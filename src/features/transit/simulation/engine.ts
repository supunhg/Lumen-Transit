import { getRouteById } from "@/features/transit/data/routes";
import { getScenarioById } from "@/features/transit/data/scenarios";
import {
  AlternativeRide,
  ConfidenceLevel,
  Recommendation,
  RouteDefinition,
  RouteSnapshot,
  Tone,
  TrackingSnapshot,
  TransitInputs,
  TransitScenario
} from "@/types/transit";
import { formatMinuteRange } from "@/utils/format";
import { clamp, roundToNearestTen } from "@/utils/number";

const trafficWeight = {
  low: 0,
  moderate: 1,
  high: 3,
  severe: 5
} as const;

const weatherWeight = {
  clear: 0,
  cloudy: 1,
  rain: 2,
  "heavy-rain": 4
} as const;

const crowdLabel = {
  light: "Light",
  moderate: "Moderate",
  busy: "Busy",
  packed: "Packed"
} as const;

const crowdTone = {
  light: "success",
  moderate: "warning",
  busy: "warning",
  packed: "danger"
} as const satisfies Record<TransitScenario["crowdLevel"], Tone>;

export function createTransitInputs(routeId?: string, scenarioId?: string): TransitInputs {
  return {
    route: getRouteById(routeId),
    scenario: getScenarioById(scenarioId)
  };
}

export function buildRouteSnapshot(route: RouteDefinition, scenario: TransitScenario): RouteSnapshot {
  const traffic = trafficWeight[scenario.trafficLevel];
  const weather = weatherWeight[scenario.weatherCondition];
  const etaBase =
    route.baseWaitEta * scenario.busDelayFactor + traffic * 0.6 + weather * 0.8 + route.corridorBias;
  const nextBusEta = clamp(Math.round(etaBase), 4, 28);
  const rangePadding = clamp(
    Math.round((1 - scenario.reliability) * 10 + weather + traffic * 0.3) + 2,
    2,
    10
  );
  const etaRange: [number, number] = [
    Math.max(2, nextBusEta - Math.max(2, Math.floor(rangePadding / 2))),
    nextBusEta + Math.max(3, rangePadding - 1)
  ];
  const confidence = deriveConfidence(scenario.reliability, etaRange);
  const alternatives = buildAlternatives(route, scenario, traffic, weather);
  const switchOption = alternatives.find((option) => option.id === "tuk") ?? alternatives[0];

  return {
    nextBusEta,
    etaRange,
    confidence,
    crowdStatus: crowdLabel[scenario.crowdLevel],
    crowdTone: crowdTone[scenario.crowdLevel],
    busFare: route.baseFare,
    typicalRangeLabel: formatMinuteRange(etaRange),
    overviewMessage: buildOverviewMessage(route, scenario, confidence, nextBusEta),
    trackingStatus: buildTrackingStatus(nextBusEta, confidence),
    lastUpdatedLabel: "30 sec ago",
    switchOption,
    alternatives: alternatives.filter((option) => option.id !== "tuk")
  };
}

export function buildRecommendation(
  snapshot: RouteSnapshot,
  route: RouteDefinition,
  scenario: TransitScenario
): Recommendation {
  const timeDelta = snapshot.nextBusEta - snapshot.switchOption.etaMinutes;
  const costDelta = snapshot.switchOption.cost - route.baseFare;
  const shouldSwitch =
    (snapshot.nextBusEta >= 16 && timeDelta >= 7) ||
    (snapshot.confidence === "Low" && timeDelta >= 5) ||
    (scenario.id === "recommended-switch" && timeDelta >= 4);
  const shouldWait =
    (snapshot.nextBusEta <= 12 && snapshot.confidence === "High") ||
    (timeDelta <= 6 && costDelta >= 180 && snapshot.confidence !== "Low") ||
    scenario.id === "recommended-wait";

  if (shouldSwitch && !shouldWait) {
    return {
      mode: "switch",
      headline: "Recommended: SWITCH",
      title: "Switch now",
      summary: `Saves ${timeDelta} mins.`,
      supportingText:
        snapshot.confidence === "Low"
          ? "Timing keeps moving."
          : "Faster trip. Higher cost.",
      costDelta,
      timeDelta
    };
  }

  return {
    mode: "wait",
    headline: "Recommended: WAIT",
    title: "Wait for the bus",
    summary: "Arrives soon. Saves cost.",
    supportingText: `Bus in ${snapshot.nextBusEta} mins.`,
    costDelta,
    timeDelta
  };
}

export function createInitialTrackingSnapshot(
  snapshot: RouteSnapshot,
  scenario: TransitScenario
): TrackingSnapshot {
  const etaMinutes = Math.max(2, snapshot.nextBusEta - 4);

  return {
    etaMinutes,
    progress: deriveProgress(snapshot.nextBusEta, etaMinutes),
    status: buildLiveStatus(etaMinutes, scenario),
    confidence: snapshot.confidence,
    lastUpdatedSeconds: 0
  };
}

export function advanceTrackingSnapshot(
  current: TrackingSnapshot,
  snapshot: RouteSnapshot,
  scenario: TransitScenario,
  tick: number
): TrackingSnapshot {
  const drift = scenario.trackingPattern[tick % scenario.trackingPattern.length] ?? 0;
  const nextEta = clamp(current.etaMinutes - 1 + drift, 1, snapshot.nextBusEta);

  return {
    etaMinutes: nextEta,
    progress: deriveProgress(snapshot.nextBusEta, nextEta),
    status: buildLiveStatus(nextEta, scenario),
    confidence: snapshot.confidence,
    lastUpdatedSeconds: 0
  };
}

function buildAlternatives(
  route: RouteDefinition,
  scenario: TransitScenario,
  traffic: number,
  weather: number
): AlternativeRide[] {
  const ridePressure = Math.max(0, scenario.rideDemandFactor - 1);

  return [
    {
      id: "tuk",
      name: "Take Tuk",
      etaMinutes: clamp(
        Math.round(route.tukBaseEta + traffic * 0.2 + weather * 0.15 + ridePressure * 3),
        3,
        18
      ),
      cost: roundToNearestTen(route.tukBaseCost * (1 + ridePressure * 0.55 + weather * 0.03)),
      accent: "primary",
      description: "Fast pickup."
    },
    {
      id: "pickme",
      name: "PickMe",
      etaMinutes: clamp(
        Math.round(route.pickMeBaseEta + traffic * 0.2 + weather * 0.2 + ridePressure * 3),
        3,
        18
      ),
      cost: roundToNearestTen(route.pickMeBaseCost * (1 + ridePressure * 0.6 + weather * 0.04)),
      accent: "success",
      description: "Quick match. Smooth pickup."
    },
    {
      id: "uber",
      name: "Uber",
      etaMinutes: clamp(
        Math.round(route.uberBaseEta + traffic * 0.35 + weather * 0.15 + ridePressure * 2.5),
        3,
        18
      ),
      cost: roundToNearestTen(route.uberBaseCost * (1 + ridePressure * 0.55 + weather * 0.03)),
      accent: "warning",
      description: "Lower fare. Slightly slower."
    }
  ];
}

function deriveConfidence(reliability: number, etaRange: [number, number]): ConfidenceLevel {
  const spread = etaRange[1] - etaRange[0];

  if (reliability >= 0.85 && spread <= 5) {
    return "High";
  }

  if (reliability >= 0.65 && spread <= 8) {
    return "Medium";
  }

  return "Low";
}

function buildOverviewMessage(
  route: RouteDefinition,
  scenario: TransitScenario,
  confidence: ConfidenceLevel,
  nextBusEta: number
) {
  if (scenario.weatherCondition === "heavy-rain") {
    return "Rain is slowing the route.";
  }

  if (confidence === "Low") {
    return "Timing may shift.";
  }

  if (nextBusEta <= 12) {
    return "Arrives soon.";
  }

  return "Traffic is slowing the route.";
}

function buildTrackingStatus(nextBusEta: number, confidence: ConfidenceLevel) {
  if (confidence === "Low") {
    return "In traffic";
  }

  if (nextBusEta <= 10) {
    return "On the way";
  }

  return "On the way";
}

function buildLiveStatus(etaMinutes: number, scenario: TransitScenario) {
  if (etaMinutes <= 3) {
    return "Almost there";
  }

  return "On the way";
}

function deriveProgress(startingEta: number, currentEta: number) {
  const completed = startingEta - currentEta;
  return clamp(completed / Math.max(1, startingEta - 1), 0.12, 0.95);
}

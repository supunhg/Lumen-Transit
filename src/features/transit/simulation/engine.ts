import { routeDefinitions, getRouteById } from "@/features/transit/data/routes";
import { transitScenarios, getScenarioById } from "@/features/transit/data/scenarios";
import {
  AlternativeRide,
  BestDepartureWindow,
  CommuterProfile,
  ConfidenceLevel,
  DepartureRecommendation,
  ProfileSummary,
  Recommendation,
  RideProvider,
  RouteAlert,
  RouteDefinition,
  RouteSnapshot,
  Tone,
  TrackingSnapshot,
  TransitAppSnapshot,
  TransitInputs,
  TransitScenario,
  TripHistoryEntry,
  UserPreferenceMode,
  WeeklyInsight
} from "@/types/transit";
import {
  formatClockTime,
  formatCurrency,
  formatMinuteRange,
  formatMinutes
} from "@/utils/format";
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

const corridorTone = {
  Stable: "success",
  Moderate: "warning",
  Volatile: "danger"
} as const satisfies Record<TransitScenario["corridorHealth"], Tone>;

const targetArrivalByTime = {
  morning: 8 * 60 + 45,
  midday: 13 * 60,
  evening: 18 * 60 + 30
} as const;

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
    overviewMessage: buildOverviewMessage(scenario, confidence, nextBusEta),
    trackingStatus: buildTrackingStatus(nextBusEta, confidence),
    lastUpdatedLabel: "just now",
    switchOption,
    alternatives: alternatives.filter((option) => option.id !== "tuk"),
    corridorHealth: scenario.corridorHealth,
    corridorTone: corridorTone[scenario.corridorHealth],
    departureWindow: route.bestDepartureWindow
  };
}

export function buildRecommendation(
  snapshot: RouteSnapshot,
  route: RouteDefinition,
  scenario: TransitScenario,
  preferenceMode: UserPreferenceMode = "balanced"
): Recommendation {
  const timeDelta = snapshot.nextBusEta - snapshot.switchOption.etaMinutes;
  const costDelta = snapshot.switchOption.cost - route.baseFare;
  const speedBias = preferenceMode === "speed-first" ? 2 : 0;
  const budgetBias = preferenceMode === "budget-first" ? 2 : 0;

  const shouldSwitch =
    (snapshot.nextBusEta >= 16 - speedBias && timeDelta >= 7 - speedBias) ||
    (snapshot.confidence === "Low" && timeDelta >= 5 - speedBias) ||
    (preferenceMode === "speed-first" && timeDelta >= 4 && snapshot.nextBusEta >= 12) ||
    (scenario.id === "recommended-switch" && timeDelta >= 4);

  const shouldWait =
    (snapshot.nextBusEta <= 12 + budgetBias && snapshot.confidence === "High") ||
    (timeDelta <= 6 + budgetBias && costDelta >= 180 - budgetBias * 20 && snapshot.confidence !== "Low") ||
    (preferenceMode === "budget-first" && costDelta >= 160 && snapshot.nextBusEta <= 15) ||
    scenario.id === "recommended-wait";

  if (shouldSwitch && !shouldWait) {
    return {
      mode: "switch",
      headline: "Recommended: SWITCH",
      title: "Switch now",
      summary: `Saves ${timeDelta} mins.`,
      supportingText:
        snapshot.confidence === "Low" ? "Timing keeps moving." : "Faster trip. Higher cost.",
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
    status: buildLiveStatus(etaMinutes),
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
    status: buildLiveStatus(nextEta),
    confidence: snapshot.confidence,
    lastUpdatedSeconds: 0
  };
}

export function buildPlannerRecommendation(
  route: RouteDefinition,
  scenario: TransitScenario,
  preferenceMode: UserPreferenceMode = "balanced",
  targetArrivalMinutes = targetArrivalByTime[scenario.timeOfDay]
): DepartureRecommendation {
  const snapshot = buildRouteSnapshot(route, scenario);
  const preferenceAdjustment =
    preferenceMode === "speed-first" ? -3 : preferenceMode === "budget-first" ? 3 : 0;
  const leadTime =
    snapshot.nextBusEta +
    20 +
    trafficWeight[scenario.trafficLevel] * 2 +
    weatherWeight[scenario.weatherCondition] +
    preferenceAdjustment;

  return {
    title: "Departure suggestion",
    suggestedDepartureLabel: formatClockTime(targetArrivalMinutes - leadTime),
    targetArrivalLabel: formatClockTime(targetArrivalMinutes),
    confidenceWindow:
      snapshot.confidence === "High"
        ? "High confidence window"
        : snapshot.confidence === "Medium"
          ? "Medium confidence window"
          : "Low confidence window",
    note:
      snapshot.confidence === "High"
        ? `Leave around ${formatClockTime(targetArrivalMinutes - leadTime)} for the steadiest run.`
        : "Leave a little earlier for a safer buffer."
  };
}

export function buildTransitAppSnapshot({
  route,
  scenario,
  preferenceMode,
  savedRouteIds,
  primaryRouteIds,
  preferredFallbackRide,
  commuterProfile,
  manualHistoryEntries = []
}: {
  route: RouteDefinition;
  scenario: TransitScenario;
  preferenceMode: UserPreferenceMode;
  savedRouteIds: string[];
  primaryRouteIds: string[];
  preferredFallbackRide: RideProvider;
  commuterProfile: CommuterProfile;
  manualHistoryEntries?: TripHistoryEntry[];
}): TransitAppSnapshot {
  const routeSnapshot = buildRouteSnapshot(route, scenario);
  const recommendation = buildRecommendation(routeSnapshot, route, scenario, preferenceMode);
  const savedRoutes = buildSavedRouteSummaries(savedRouteIds, scenario, preferenceMode);
  const tripHistory = [...manualHistoryEntries, ...buildSeededTripHistory(primaryRouteIds, preferenceMode)].slice(
    0,
    6
  );
  const weeklyInsights = buildWeeklyInsights(route, routeSnapshot, savedRoutes, preferenceMode);
  const departureRecommendation = buildPlannerRecommendation(route, scenario, preferenceMode);
  const bestDepartureWindows = buildBestDepartureWindows(route, scenario);
  const alerts = buildRouteAlerts(route, scenario, routeSnapshot, savedRouteIds);
  const profileSummary = buildProfileSummary(
    commuterProfile,
    primaryRouteIds,
    preferenceMode,
    preferredFallbackRide
  );

  return {
    homeDashboard: {
      selectedRouteLabel: route.label,
      nextBusLabel: formatMinutes(routeSnapshot.nextBusEta),
      confidenceLabel: routeSnapshot.confidence,
      recommendationLine:
        recommendation.mode === "wait"
          ? "Wait. The next bus is close."
          : "Switch now for a faster trip.",
      corridorHealth: routeSnapshot.corridorHealth,
      confidenceTone: routeSnapshot.crowdTone === "danger" ? "warning" : "success",
      corridorTone: routeSnapshot.corridorTone
    },
    recommendation,
    savedRoutes,
    tripHistory,
    weeklyInsights,
    departureRecommendation,
    bestDepartureWindows,
    alerts,
    profileSummary
  };
}

export function createTripHistoryEntry({
  route,
  snapshot,
  journeyMode,
  alternative
}: {
  route: RouteDefinition;
  snapshot: RouteSnapshot;
  journeyMode: "wait" | "ride";
  alternative?: AlternativeRide | null;
}): TripHistoryEntry {
  const waitSavings = Math.max(0, snapshot.switchOption.cost - route.baseFare);

  if (journeyMode === "wait") {
    return {
      id: `history-${Date.now()}`,
      routeId: route.id,
      routeLabel: route.label,
      decisionLabel: "Waited for Bus",
      etaLabel: formatMinutes(snapshot.nextBusEta),
      costLabel: formatCurrency(route.baseFare),
      savedLabel: `Saved Rs. ${waitSavings}`,
      timestampLabel: "Just now",
      tone: "success"
    };
  }

  const selectedRide = alternative ?? snapshot.alternatives[0];

  return {
    id: `history-${Date.now()}`,
    routeId: route.id,
    routeLabel: route.label,
    decisionLabel: `Took ${selectedRide.name}`,
    etaLabel: formatMinutes(selectedRide.etaMinutes),
    costLabel: formatCurrency(selectedRide.cost),
    savedLabel: `Paid Rs. ${selectedRide.cost - route.baseFare} extra`,
    timestampLabel: "Just now",
    tone: selectedRide.accent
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

function buildSavedRouteSummaries(
  savedRouteIds: string[],
  scenario: TransitScenario,
  preferenceMode: UserPreferenceMode
) {
  return Array.from(new Set(savedRouteIds)).map((routeId) => {
    const route = getRouteById(routeId);
    const snapshot = buildRouteSnapshot(route, scenario);
    const recommendation = buildRecommendation(snapshot, route, scenario, preferenceMode);

    return {
      id: route.id,
      routeId: route.id,
      label: route.label,
      note: route.commonUse,
      nextBusLabel: formatMinutes(snapshot.nextBusEta),
      confidence: snapshot.confidence,
      recommendationLine: recommendation.summary,
      windowLabel: route.bestDepartureWindow,
      isFavorite: true
    };
  });
}

function buildSeededTripHistory(
  primaryRouteIds: string[],
  preferenceMode: UserPreferenceMode
): TripHistoryEntry[] {
  const seedRoutes = Array.from(new Set(primaryRouteIds)).slice(0, 3);
  const fallbackRoutes = routeDefinitions.slice(0, 3).map((route) => route.id);
  const routeIds = seedRoutes.length > 0 ? seedRoutes : fallbackRoutes;
  const scenarioIds = ["recommended-wait", "morning-rush", "recommended-switch"] as const;
  const timestamps = ["Today · 8:10 AM", "Yesterday · 6:40 PM", "Tue · 7:25 AM"];

  return routeIds.map((routeId, index) => {
    const route = getRouteById(routeId);
    const scenario = getScenarioById(scenarioIds[index] ?? "midday-normal");
    const snapshot = buildRouteSnapshot(route, scenario);
    const recommendation = buildRecommendation(snapshot, route, scenario, preferenceMode);
    const shouldWait = recommendation.mode === "wait";

    if (shouldWait) {
      return {
        id: `seed-${route.id}-${index}`,
        routeId: route.id,
        routeLabel: route.label,
        decisionLabel: "Waited for Bus",
        etaLabel: formatMinutes(snapshot.nextBusEta),
        costLabel: formatCurrency(route.baseFare),
        savedLabel: `Saved Rs. ${Math.max(0, snapshot.switchOption.cost - route.baseFare)}`,
        timestampLabel: timestamps[index] ?? "Today",
        tone: "success"
      };
    }

    const ride = snapshot.alternatives[0];

    return {
      id: `seed-${route.id}-${index}`,
      routeId: route.id,
      routeLabel: route.label,
      decisionLabel: `Took ${ride.name}`,
      etaLabel: formatMinutes(ride.etaMinutes),
      costLabel: formatCurrency(ride.cost),
      savedLabel: `Faster by ${snapshot.nextBusEta - ride.etaMinutes} mins`,
      timestampLabel: timestamps[index] ?? "Today",
      tone: ride.accent
    };
  });
}

function buildWeeklyInsights(
  route: RouteDefinition,
  snapshot: RouteSnapshot,
  savedRoutes: ReturnType<typeof buildSavedRouteSummaries>,
  preferenceMode: UserPreferenceMode
): WeeklyInsight[] {
  const confidenceCount = savedRoutes.filter((savedRoute) => savedRoute.confidence === "High").length;
  const savingsValue = 1200 + route.baseFare * savedRoutes.length;
  const preferenceNote =
    preferenceMode === "budget-first"
      ? "More waits kept weekly spend lower."
      : preferenceMode === "speed-first"
        ? "Switches trimmed average commute time."
        : "Balanced decisions kept both time and cost steady.";

  return [
    {
      id: "confidence",
      label: "Average confidence",
      value: `${confidenceCount}/${savedRoutes.length} routes high`,
      detail: `${route.corridorName} is strongest around ${route.bestDepartureWindow}.`,
      tone: snapshot.confidence === "High" ? "success" : "warning"
    },
    {
      id: "savings",
      label: "Money saved by waiting",
      value: `Rs. ${savingsValue}`,
      detail: preferenceNote,
      tone: "success"
    },
    {
      id: "window",
      label: "Best departure window",
      value: route.bestDepartureWindow,
      detail: "This route tends to stay more reliable in that band.",
      tone: "primary"
    }
  ];
}

function buildBestDepartureWindows(
  route: RouteDefinition,
  scenario: TransitScenario
): BestDepartureWindow[] {
  return [
    {
      id: `${route.id}-best`,
      label: route.bestDepartureWindow,
      confidence: scenario.reliability >= 0.85 ? "High" : "Medium",
      note: `${route.corridorName} stays steadier in this window.`
    },
    {
      id: `${route.id}-backup`,
      label: scenario.timeOfDay === "morning" ? "8:00 AM - 8:20 AM" : "5:55 PM - 6:15 PM",
      confidence: scenario.corridorHealth === "Volatile" ? "Medium" : "High",
      note: "Good fallback if you miss the earlier run."
    },
    {
      id: `${route.id}-late`,
      label: scenario.timeOfDay === "midday" ? "1:25 PM - 1:45 PM" : "6:25 PM - 6:45 PM",
      confidence: scenario.corridorHealth === "Stable" ? "High" : "Low",
      note: "Works best when traffic is not building."
    }
  ];
}

function buildRouteAlerts(
  route: RouteDefinition,
  scenario: TransitScenario,
  snapshot: RouteSnapshot,
  savedRouteIds: string[]
): RouteAlert[] {
  const alerts: RouteAlert[] = [];

  if (scenario.corridorHealth !== "Stable") {
    alerts.push({
      id: `${route.id}-corridor`,
      type: "corridor",
      severity: scenario.corridorHealth === "Volatile" ? "High" : "Medium",
      title: `${route.corridorName} is slower than usual`,
      summary: `Route ${route.code} is moving with wider gaps.`,
      recommendation: "Check the decision view before leaving.",
      routeId: route.id,
      routeLabel: route.label,
      corridorName: route.corridorName,
      timestampLabel: "Updated 2 mins ago"
    });
  }

  if (scenario.weatherCondition === "rain" || scenario.weatherCondition === "heavy-rain") {
    alerts.push({
      id: `${route.id}-weather`,
      type: "weather",
      severity: scenario.weatherCondition === "heavy-rain" ? "High" : "Medium",
      title: "Rain delay risk",
      summary: `Rain is affecting arrivals on ${route.label}.`,
      recommendation: "Leave earlier if timing matters.",
      routeId: route.id,
      routeLabel: route.label,
      corridorName: route.corridorName,
      timestampLabel: "Updated 5 mins ago"
    });
  }

  if (snapshot.confidence !== "High") {
    alerts.push({
      id: `${route.id}-confidence`,
      type: "low-confidence",
      severity: snapshot.confidence === "Low" ? "High" : "Medium",
      title: "Low confidence window",
      summary: `Arrival confidence is ${snapshot.confidence.toLowerCase()} right now.`,
      recommendation: "Keep a fallback ride in mind.",
      routeId: route.id,
      routeLabel: route.label,
      corridorName: route.corridorName,
      timestampLabel: "Updated just now"
    });
  }

  if (scenario.trafficLevel === "high" || scenario.trafficLevel === "severe") {
    const secondaryRoute = getRouteById(savedRouteIds[1] ?? route.id);
    alerts.push({
      id: `${secondaryRoute.id}-traffic`,
      type: "congestion",
      severity: scenario.trafficLevel === "severe" ? "High" : "Medium",
      title: "Congestion notice",
      summary: `${secondaryRoute.corridorName} is building up.`,
      recommendation: "Expect slower turnarounds near the city.",
      routeId: secondaryRoute.id,
      routeLabel: secondaryRoute.label,
      corridorName: secondaryRoute.corridorName,
      timestampLabel: "Updated 8 mins ago"
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      id: `${route.id}-steady`,
      type: "corridor",
      severity: "Low",
      title: `${route.label} is running steady`,
      summary: "Confidence is strong and corridor movement looks normal.",
      recommendation: "A good window to stay with the bus plan.",
      routeId: route.id,
      routeLabel: route.label,
      corridorName: route.corridorName,
      timestampLabel: "Updated just now"
    });
  }

  return alerts.slice(0, 4);
}

function buildProfileSummary(
  commuterProfile: CommuterProfile,
  primaryRouteIds: string[],
  preferenceMode: UserPreferenceMode,
  preferredFallbackRide: RideProvider
): ProfileSummary {
  const decisionStyle =
    preferenceMode === "budget-first"
      ? "Budget-first"
      : preferenceMode === "speed-first"
        ? "Speed-first"
        : "Balanced";

  const fallbackLabel =
    preferredFallbackRide === "pickme"
      ? "PickMe"
      : preferredFallbackRide === "uber"
        ? "Uber"
        : "Tuk";

  return {
    commuterType: commuterProfile,
    mainRoutes: primaryRouteIds.map((routeId) => getRouteById(routeId).label),
    decisionStyle,
    preferredFallbackLabel: fallbackLabel
  };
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

function buildLiveStatus(etaMinutes: number) {
  if (etaMinutes <= 3) {
    return "Almost there";
  }

  return "On the way";
}

function deriveProgress(startingEta: number, currentEta: number) {
  const completed = startingEta - currentEta;
  return clamp(completed / Math.max(1, startingEta - 1), 0.12, 0.95);
}

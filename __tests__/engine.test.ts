import {
  advanceTrackingSnapshot,
  buildRecommendation,
  buildRouteSnapshot,
  createInitialTrackingSnapshot
} from "@/features/transit/simulation/engine";
import { getRouteById } from "@/features/transit/data/routes";
import { getScenarioById } from "@/features/transit/data/scenarios";

describe("transit simulation engine", () => {
  it("returns the expected midday-normal demo state for Route 138", () => {
    const route = getRouteById("138-colombo");
    const scenario = getScenarioById("midday-normal");
    const snapshot = buildRouteSnapshot(route, scenario);

    expect(snapshot.nextBusEta).toBe(12);
    expect(snapshot.typicalRangeLabel).toBe("10-15 mins");
    expect(snapshot.confidence).toBe("High");
    expect(snapshot.crowdStatus).toBe("Moderate");
    expect(snapshot.switchOption.etaMinutes).toBe(5);
    expect(snapshot.switchOption.cost).toBe(300);
    expect(snapshot.alternatives[0].name).toBe("PickMe");
    expect(snapshot.alternatives[0].etaMinutes).toBe(4);
    expect(snapshot.alternatives[0].cost).toBe(320);
    expect(snapshot.alternatives[1].name).toBe("Uber");
    expect(snapshot.alternatives[1].etaMinutes).toBe(6);
    expect(snapshot.alternatives[1].cost).toBe(290);
  });

  it("recommends waiting in the recommended-wait scenario", () => {
    const route = getRouteById("138-colombo");
    const scenario = getScenarioById("recommended-wait");
    const snapshot = buildRouteSnapshot(route, scenario);
    const recommendation = buildRecommendation(snapshot, route, scenario);

    expect(recommendation.mode).toBe("wait");
    expect(recommendation.headline).toBe("Recommended: WAIT");
  });

  it("recommends switching in the recommended-switch scenario", () => {
    const route = getRouteById("138-colombo");
    const scenario = getScenarioById("recommended-switch");
    const snapshot = buildRouteSnapshot(route, scenario);
    const recommendation = buildRecommendation(snapshot, route, scenario);

    expect(recommendation.mode).toBe("switch");
    expect(recommendation.headline).toBe("Recommended: SWITCH");
  });

  it("widens the ETA range and lowers confidence for the low-confidence scenario", () => {
    const route = getRouteById("138-colombo");
    const stableSnapshot = buildRouteSnapshot(route, getScenarioById("midday-normal"));
    const lowConfidenceSnapshot = buildRouteSnapshot(route, getScenarioById("low-confidence-route"));

    const stableSpread = stableSnapshot.etaRange[1] - stableSnapshot.etaRange[0];
    const unstableSpread = lowConfidenceSnapshot.etaRange[1] - lowConfidenceSnapshot.etaRange[0];

    expect(lowConfidenceSnapshot.confidence).toBe("Low");
    expect(unstableSpread).toBeGreaterThan(stableSpread);
  });

  it("keeps tracking ETA non-negative as the simulated polling advances", () => {
    const route = getRouteById("138-colombo");
    const scenario = getScenarioById("midday-normal");
    const snapshot = buildRouteSnapshot(route, scenario);
    let tracking = createInitialTrackingSnapshot(snapshot, scenario);

    for (let tick = 0; tick < 12; tick += 1) {
      tracking = advanceTrackingSnapshot(tracking, snapshot, scenario, tick);
    }

    expect(tracking.etaMinutes).toBeGreaterThanOrEqual(1);
    expect(tracking.lastUpdatedSeconds).toBe(0);
  });
});

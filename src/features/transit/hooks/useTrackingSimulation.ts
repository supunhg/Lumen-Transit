import { useEffect, useState } from "react";

import {
  advanceTrackingSnapshot,
  createInitialTrackingSnapshot
} from "@/features/transit/simulation/engine";
import { RouteSnapshot, TransitScenario } from "@/types/transit";

export function useTrackingSimulation(snapshot: RouteSnapshot, scenario: TransitScenario) {
  const [tracking, setTracking] = useState(() => createInitialTrackingSnapshot(snapshot, scenario));
  const [tick, setTick] = useState(0);
  const patternKey = scenario.trackingPattern.join("-");

  useEffect(() => {
    setTracking(createInitialTrackingSnapshot(snapshot, scenario));
    setTick(0);
  }, [scenario.id, snapshot.nextBusEta, snapshot.confidence]);

  useEffect(() => {
    const ageTimer = setInterval(() => {
      setTracking((current) => ({
        ...current,
        lastUpdatedSeconds: Math.min(59, current.lastUpdatedSeconds + 1)
      }));
    }, 1000);

    const pollTimer = setInterval(() => {
      setTick((currentTick) => {
        const nextTick = currentTick + 1;
        setTracking((current) => advanceTrackingSnapshot(current, snapshot, scenario, nextTick));
        return nextTick;
      });
    }, 6000);

    return () => {
      clearInterval(ageTimer);
      clearInterval(pollTimer);
    };
  }, [patternKey, scenario.id, snapshot.confidence, snapshot.nextBusEta]);

  return tracking;
}

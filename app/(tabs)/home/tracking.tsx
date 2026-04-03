import { router } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { createTripHistoryEntry } from "@/features/transit/simulation/engine";
import { LiveTrackingScreen } from "@/features/transit/screens/LiveTrackingScreen";

export default function TrackingRoute() {
  const { recordTripHistory } = useTransitContext();
  const { route, routeSnapshot } = useTransitJourney();

  return (
    <LiveTrackingScreen
      onConfirm={() => {
        recordTripHistory(
          createTripHistoryEntry({
            route,
            snapshot: routeSnapshot,
            journeyMode: "wait"
          })
        );
        router.push("/(tabs)/home/outcome");
      }}
    />
  );
}

import { router } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";
import { SavedRoutesScreen } from "@/features/trips/screens/SavedRoutesScreen";

export default function TripsIndexRoute() {
  const { selectRoute } = useTransitContext();

  return (
    <SavedRoutesScreen
      onOpenHistory={() => router.push("/(tabs)/trips/history")}
      onOpenInsights={() => router.push("/(tabs)/trips/insights")}
      onOpenPlanner={() => router.push("/(tabs)/trips/planner")}
      onOpenRoute={(routeId) => {
        selectRoute(routeId);
        router.push("/(tabs)/home/route-overview");
      }}
    />
  );
}

import { router } from "expo-router";

import { RouteOverviewScreen } from "@/features/transit/screens/RouteOverviewScreen";

export default function RouteOverviewRoute() {
  return <RouteOverviewScreen onViewDecision={() => router.push("/(tabs)/home/decision")} />;
}

import { router } from "expo-router";

import { HomeScreen } from "@/features/transit/screens/HomeScreen";

export default function HomeTabRoute() {
  return (
    <HomeScreen
      onCheckRoute={() => router.push("/(tabs)/home/route-overview")}
      onOpenAlerts={() => router.push("/(tabs)/alerts")}
      onOpenTrips={() => router.push("/(tabs)/trips")}
    />
  );
}

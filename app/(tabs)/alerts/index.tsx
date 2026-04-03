import { router } from "expo-router";

import { AlertCenterScreen } from "@/features/alerts/screens/AlertCenterScreen";

export default function AlertsIndexRoute() {
  return (
    <AlertCenterScreen
      onOpenAlert={(alertId) => router.push(`/(tabs)/alerts/${alertId}`)}
      onOpenPreferences={() => router.push("/(tabs)/alerts/preferences")}
    />
  );
}

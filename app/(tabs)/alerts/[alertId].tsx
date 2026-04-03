import { useLocalSearchParams, router } from "expo-router";

import { AlertDetailScreen } from "@/features/alerts/screens/AlertDetailScreen";

export default function AlertDetailRoute() {
  const { alertId } = useLocalSearchParams<{ alertId: string }>();

  return (
    <AlertDetailScreen
      alertId={alertId ?? ""}
      onOpenPreferences={() => router.push("/(tabs)/alerts/preferences")}
    />
  );
}

import { router } from "expo-router";

import { ProfileOverviewScreen } from "@/features/profile/screens/ProfileOverviewScreen";

export default function ProfileIndexRoute() {
  return (
    <ProfileOverviewScreen
      onOpenPreferences={() => router.push("/(tabs)/profile/preferences")}
      onOpenSettings={() => router.push("/(tabs)/profile/settings")}
    />
  );
}

import { router } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";
import { SettingsScreen } from "@/features/profile/screens/SettingsScreen";

export default function SettingsRoute() {
  const { resetOnboarding } = useTransitContext();

  return (
    <SettingsScreen
      onOpenOnboarding={() => {
        resetOnboarding();
        router.push("/onboarding");
      }}
    />
  );
}

import { Redirect } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";

export default function IndexRoute() {
  const { hasCompletedOnboarding } = useTransitContext();

  if (!hasCompletedOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)/home" />;
}

import { router } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";
import { DecisionScreen } from "@/features/transit/screens/DecisionScreen";

export default function DecisionRoute() {
  const { setJourneyMode, selectAlternative } = useTransitContext();

  return (
    <DecisionScreen
      onSeeAlternatives={() => router.push("/(tabs)/home/alternatives")}
      onWait={() => {
        selectAlternative(null);
        setJourneyMode("wait");
        router.push("/(tabs)/home/tracking");
      }}
    />
  );
}

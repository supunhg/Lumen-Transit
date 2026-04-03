import { router } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";
import { OutcomeScreen } from "@/features/transit/screens/OutcomeScreen";

export default function OutcomeRoute() {
  const { resetJourney } = useTransitContext();

  return (
    <OutcomeScreen
      onRestart={() => {
        resetJourney();
        router.replace("/(tabs)/home");
      }}
    />
  );
}

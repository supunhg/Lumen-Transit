import { router } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";
import { AlternativesScreen } from "@/features/transit/screens/AlternativesScreen";

export default function AlternativesRoute() {
  const { selectAlternative, setJourneyMode } = useTransitContext();

  return (
    <AlternativesScreen
      onChooseRide={(provider) => {
        selectAlternative(provider);
        setJourneyMode("ride");
        router.push("/outcome");
      }}
    />
  );
}

import { router } from "expo-router";

import { useTransitContext } from "@/features/transit/context/TransitProvider";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { createTripHistoryEntry } from "@/features/transit/simulation/engine";
import { AlternativesScreen } from "@/features/transit/screens/AlternativesScreen";

export default function AlternativesRoute() {
  const { selectAlternative, setJourneyMode, recordTripHistory } = useTransitContext();
  const { route, routeSnapshot } = useTransitJourney();

  return (
    <AlternativesScreen
      onChooseRide={(provider) => {
        const alternative =
          routeSnapshot.alternatives.find((option) => option.id === provider) ?? routeSnapshot.alternatives[0];

        selectAlternative(provider);
        setJourneyMode("ride");
        recordTripHistory(
          createTripHistoryEntry({
            route,
            snapshot: routeSnapshot,
            journeyMode: "ride",
            alternative
          })
        );
        router.push("/(tabs)/home/outcome");
      }}
    />
  );
}

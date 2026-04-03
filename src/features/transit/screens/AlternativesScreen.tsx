import { ScreenShell } from "@/components/ui/ScreenShell";
import { AlternativeRideCard } from "@/features/transit/components/AlternativeRideCard";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { RideProvider } from "@/types/transit";

interface AlternativesScreenProps {
  onChooseRide: (provider: RideProvider) => void;
}

export function AlternativesScreen({ onChooseRide }: AlternativesScreenProps) {
  const { routeSnapshot } = useTransitJourney();

  return (
    <ScreenShell subtitle="Choose the quickest option." title="Faster options available">
      {routeSnapshot.alternatives.map((ride) => (
        <AlternativeRideCard
          key={ride.id}
          ctaLabel={ride.name === "PickMe" ? "Choose PickMe" : "Choose Uber"}
          onPress={() => onChooseRide(ride.id)}
          ride={ride}
        />
      ))}
    </ScreenShell>
  );
}

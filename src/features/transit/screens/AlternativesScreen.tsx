import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { AlternativeRideCard } from "@/features/transit/components/AlternativeRideCard";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { RideProvider } from "@/types/transit";
import { formatCurrency } from "@/utils/format";

interface AlternativesScreenProps {
  onChooseRide: (provider: RideProvider) => void;
}

export function AlternativesScreen({ onChooseRide }: AlternativesScreenProps) {
  const { routeSnapshot, route, preferredFallbackRide } = useTransitJourney();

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
      <Card className="gap-4 p-5">
        <InfoRow label="Bus fare" value={formatCurrency(route.baseFare)} />
        <InfoRow label="Best fallback" value={preferredFallbackRide === "pickme" ? "PickMe" : preferredFallbackRide === "uber" ? "Uber" : "Tuk"} />
        <InfoRow label="Current bus ETA" value={`${routeSnapshot.nextBusEta} mins`} />
      </Card>
    </ScreenShell>
  );
}

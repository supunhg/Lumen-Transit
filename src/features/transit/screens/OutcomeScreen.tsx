import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { OutcomePanel } from "@/features/transit/components/OutcomePanel";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { formatCurrency, formatMinutes } from "@/utils/format";

interface OutcomeScreenProps {
  onRestart: () => void;
}

export function OutcomeScreen({ onRestart }: OutcomeScreenProps) {
  const { journeyMode, routeSnapshot, selectedAlternative, route } = useTransitJourney();
  const mode = journeyMode ?? "wait";
  const headline = mode === "wait" ? "Bus arriving soon" : "Driver on the way";
  const eta =
    mode === "wait"
      ? formatMinutes(Math.max(2, routeSnapshot.nextBusEta - 4))
      : formatMinutes(selectedAlternative?.etaMinutes ?? 4);

  return (
    <ScreenShell
      title="Trip update"
      footer={<Button label="Back to Home" onPress={onRestart} />}
    >
      <OutcomePanel eta={eta} headline={headline} />
      <Card className="gap-4 p-5">
        <InfoRow label="Route" value={route.label} />
        <InfoRow label="Choice" value={mode === "wait" ? "Waited for Bus" : selectedAlternative?.name ?? "Ride booked"} />
        <InfoRow
          label="Cost"
          value={mode === "wait" ? formatCurrency(route.baseFare) : formatCurrency(selectedAlternative?.cost ?? routeSnapshot.alternatives[0].cost)}
        />
      </Card>
    </ScreenShell>
  );
}

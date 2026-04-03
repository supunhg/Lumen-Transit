import { Text } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { OutcomePanel } from "@/features/transit/components/OutcomePanel";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { formatMinutes } from "@/utils/format";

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
      <Card className="gap-3">
        <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">
          {mode === "wait" ? "Route" : "Ride"}
        </Text>
        <Text className="text-[24px] font-bold text-ink">
          {mode === "wait" ? `Route ${route.code}` : selectedAlternative?.name ?? "Ride confirmed"}
        </Text>
        <Text className="text-[15px] text-muted">
          {mode === "wait" ? route.destination : "Pickup confirmed"}
        </Text>
      </Card>
    </ScreenShell>
  );
}

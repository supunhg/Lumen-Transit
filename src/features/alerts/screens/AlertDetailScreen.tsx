import { Text } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { InfoRow } from "@/components/ui/InfoRow";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";

interface AlertDetailScreenProps {
  alertId: string;
  onOpenPreferences: () => void;
}

export function AlertDetailScreen({ alertId, onOpenPreferences }: AlertDetailScreenProps) {
  const { appSnapshot } = useTransitJourney();
  const alert = appSnapshot.alerts.find((entry) => entry.id === alertId) ?? appSnapshot.alerts[0];
  const tone =
    alert.severity === "High" ? "danger" : alert.severity === "Medium" ? "warning" : "success";

  return (
    <ScreenShell
      subtitle={alert.routeLabel}
      title={alert.title}
      footer={<Button label="Alert Preferences" onPress={onOpenPreferences} variant="secondary" />}
    >
      <Card className="gap-4 p-5">
        <Chip className="self-start" label={alert.severity} tone={tone} />
        <Text className="text-[16px] leading-6 text-muted">{alert.summary}</Text>
        <InfoRow label="Corridor" value={alert.corridorName} />
        <InfoRow label="Route" value={alert.routeLabel} />
        <InfoRow label="Updated" value={alert.timestampLabel} />
      </Card>
      <Card className="gap-3 p-5">
        <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">
          Recommendation
        </Text>
        <Text className="text-[22px] font-bold text-ink">{alert.recommendation}</Text>
      </Card>
    </ScreenShell>
  );
}

import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { AlertListCard } from "@/features/alerts/components/AlertListCard";

interface AlertCenterScreenProps {
  onOpenAlert: (alertId: string) => void;
  onOpenPreferences: () => void;
}

export function AlertCenterScreen({ onOpenAlert, onOpenPreferences }: AlertCenterScreenProps) {
  const { appSnapshot } = useTransitJourney();

  return (
    <ScreenShell subtitle="Watch the routes that matter to you." title="Alerts">
      <SectionHeader
        actionLabel="Preferences"
        onPressAction={onOpenPreferences}
        subtitle="Current corridor and confidence notices."
        title="Alert Center"
      />
      {appSnapshot.alerts.map((alert) => (
        <AlertListCard alert={alert} key={alert.id} onPress={() => onOpenAlert(alert.id)} />
      ))}
    </ScreenShell>
  );
}

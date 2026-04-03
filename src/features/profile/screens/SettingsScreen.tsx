import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { SettingRow } from "@/features/profile/components/SettingRow";

interface SettingsScreenProps {
  onOpenOnboarding: () => void;
}

export function SettingsScreen({ onOpenOnboarding }: SettingsScreenProps) {
  const {
    notificationsEnabled,
    setNotificationsEnabled,
    themePreference,
    setThemePreference
  } = useTransitJourney();

  return (
    <ScreenShell subtitle="Manage alerts and app behavior." title="Settings">
      <SectionHeader subtitle="App-level preferences." title="General" />
      <Card className="gap-3 p-5">
        <SettingRow
          label="Notifications"
          onPress={() => setNotificationsEnabled(!notificationsEnabled)}
          value={notificationsEnabled ? "On" : "Off"}
        />
        <SettingRow
          label="Theme"
          onPress={() => setThemePreference(themePreference === "light" ? "system" : "light")}
          value={themePreference === "light" ? "Light" : "System"}
        />
        <SettingRow label="Data mode" value="Local intelligence" />
      </Card>

      <SectionHeader subtitle="Walk through your setup again." title="Onboarding" />
      <Card className="gap-4 p-5">
        <Button label="Open Onboarding" onPress={onOpenOnboarding} variant="secondary" />
      </Card>
    </ScreenShell>
  );
}

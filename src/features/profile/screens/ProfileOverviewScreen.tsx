import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { NavigationCard } from "@/components/ui/NavigationCard";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { ProfileSummaryCard } from "@/features/profile/components/ProfileSummaryCard";

interface ProfileOverviewScreenProps {
  onOpenPreferences: () => void;
  onOpenSettings: () => void;
}

export function ProfileOverviewScreen({
  onOpenPreferences,
  onOpenSettings
}: ProfileOverviewScreenProps) {
  const { appSnapshot, maxAcceptableWait, preferredFallbackRide } = useTransitJourney();

  return (
    <ScreenShell subtitle="Your commute defaults and preferences." title="Profile">
      <ProfileSummaryCard summary={appSnapshot.profileSummary} />
      <Card className="gap-4 p-5">
        <InfoRow label="Decision style" value={appSnapshot.profileSummary.decisionStyle} />
        <InfoRow label="Max wait" value={`${maxAcceptableWait} mins`} />
        <InfoRow
          label="Preferred fallback"
          value={
            preferredFallbackRide === "pickme"
              ? "PickMe"
              : preferredFallbackRide === "uber"
                ? "Uber"
                : "Tuk"
          }
        />
      </Card>
      <NavigationCard
        icon="tune-variant"
        onPress={onOpenPreferences}
        subtitle="Adjust how Lumen weighs time, cost, and fallback rides."
        title="Travel Preferences"
      />
      <NavigationCard
        icon="cog-outline"
        onPress={onOpenSettings}
        subtitle="Manage notifications, theme, and app settings."
        title="Settings"
      />
    </ScreenShell>
  );
}

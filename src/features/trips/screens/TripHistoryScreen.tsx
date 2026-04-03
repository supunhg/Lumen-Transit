import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { HistoryEntryCard } from "@/features/trips/components/HistoryEntryCard";

export function TripHistoryScreen() {
  const { appSnapshot } = useTransitJourney();

  return (
    <ScreenShell subtitle="Recent choices and outcomes." title="Trip History">
      <SectionHeader subtitle="Your latest pre-boarding decisions." title="Recent trips" />
      {appSnapshot.tripHistory.map((entry) => (
        <HistoryEntryCard key={entry.id} entry={entry} />
      ))}
    </ScreenShell>
  );
}

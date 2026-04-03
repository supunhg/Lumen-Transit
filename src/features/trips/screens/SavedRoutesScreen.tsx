import { ScreenShell } from "@/components/ui/ScreenShell";
import { NavigationCard } from "@/components/ui/NavigationCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { SavedRouteCard } from "@/features/trips/components/SavedRouteCard";

interface SavedRoutesScreenProps {
  onOpenHistory: () => void;
  onOpenInsights: () => void;
  onOpenPlanner: () => void;
  onOpenRoute: (routeId: string) => void;
}

export function SavedRoutesScreen({
  onOpenHistory,
  onOpenInsights,
  onOpenPlanner,
  onOpenRoute
}: SavedRoutesScreenProps) {
  const { appSnapshot } = useTransitJourney();

  return (
    <ScreenShell subtitle="Shortcuts for your regular commute." title="Trips">
      <SectionHeader subtitle="Routes you return to often." title="Saved routes" />
      {appSnapshot.savedRoutes.map((route) => (
        <SavedRouteCard key={route.id} onPress={() => onOpenRoute(route.routeId)} route={route} />
      ))}

      <SectionHeader subtitle="More ways to plan and review." title="Trip tools" />
      <NavigationCard
        badge={`${appSnapshot.tripHistory.length} recent`}
        icon="history"
        onPress={onOpenHistory}
        subtitle="See recent decisions, ETAs, and spend."
        title="Trip History"
      />
      <NavigationCard
        badge="Weekly view"
        icon="chart-line"
        onPress={onOpenInsights}
        subtitle="Review confidence, savings, and best windows."
        title="Commute Insights"
      />
      <NavigationCard
        badge={appSnapshot.departureRecommendation.confidenceWindow}
        icon="clock-time-four-outline"
        onPress={onOpenPlanner}
        subtitle="Plan a departure time around route confidence."
        title="Trip Planner"
      />
    </ScreenShell>
  );
}

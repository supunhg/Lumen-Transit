import { Text } from "react-native";

import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { InsightCard } from "@/features/trips/components/InsightCard";

export function CommuteInsightsScreen() {
  const { appSnapshot } = useTransitJourney();

  return (
    <ScreenShell subtitle="Patterns from your regular travel." title="Commute Insights">
      <SectionHeader subtitle="Weekly route performance." title="Highlights" />
      {appSnapshot.weeklyInsights.map((insight) => (
        <InsightCard insight={insight} key={insight.id} />
      ))}

      <SectionHeader subtitle="Windows that usually travel better." title="Best departure windows" />
      {appSnapshot.bestDepartureWindows.map((window) => (
        <Card className="gap-3 p-5" key={window.id}>
          <Text className="text-[20px] font-bold text-ink">{window.label}</Text>
          <Text className="text-[14px] text-muted">{window.note}</Text>
          <Chip
            label={window.confidence}
            tone={
              window.confidence === "High"
                ? "success"
                : window.confidence === "Medium"
                  ? "warning"
                  : "danger"
            }
            className="self-start"
          />
        </Card>
      ))}
    </ScreenShell>
  );
}

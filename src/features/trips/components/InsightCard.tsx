import { Text } from "react-native";

import { Card } from "@/components/ui/Card";
import { WeeklyInsight } from "@/types/transit";

interface InsightCardProps {
  insight: WeeklyInsight;
}

export function InsightCard({ insight }: InsightCardProps) {
  return (
    <Card className="gap-3 p-5">
      <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">{insight.label}</Text>
      <Text className="text-[28px] font-bold text-ink">{insight.value}</Text>
      <Text className="text-[14px] leading-5 text-muted">{insight.detail}</Text>
    </Card>
  );
}

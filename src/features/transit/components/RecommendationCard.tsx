import { Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { Recommendation } from "@/types/transit";

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <Card className="gap-4 border-primary/10 bg-primarySoft p-6">
      <Text className="text-[12px] font-semibold uppercase tracking-[1px] text-primary">
        Recommendation
      </Text>
      <View className="gap-2">
        <Text className="text-[28px] font-bold text-ink">{recommendation.headline}</Text>
        <Text className="text-[18px] font-semibold text-ink">{recommendation.summary}</Text>
        <Text className="text-[15px] leading-6 text-muted">{recommendation.supportingText}</Text>
      </View>
    </Card>
  );
}

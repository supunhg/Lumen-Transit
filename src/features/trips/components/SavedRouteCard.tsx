import { Text, View } from "react-native";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { SavedRouteSummary } from "@/types/transit";

interface SavedRouteCardProps {
  route: SavedRouteSummary;
  onPress?: () => void;
}

export function SavedRouteCard({ route, onPress }: SavedRouteCardProps) {
  const content = (
    <Card className="gap-4 p-5">
      <View className="flex-row items-start justify-between gap-4">
        <View className="flex-1">
          <Text className="text-[20px] font-bold text-ink">{route.label}</Text>
          <Text className="mt-1 text-[14px] text-muted">{route.note}</Text>
        </View>
        <Chip label={route.confidence} tone={route.confidence === "High" ? "success" : route.confidence === "Medium" ? "warning" : "danger"} />
      </View>
      <View className="flex-row gap-3">
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">Next Bus</Text>
          <Text className="mt-2 text-[24px] font-bold text-ink">{route.nextBusLabel}</Text>
        </View>
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">Best Window</Text>
          <Text className="mt-2 text-[18px] font-bold text-ink">{route.windowLabel}</Text>
        </View>
      </View>
      <Text className="text-[14px] leading-5 text-muted">{route.recommendationLine}</Text>
    </Card>
  );

  if (!onPress) {
    return content;
  }

  return <AnimatedPressable onPress={onPress}>{content}</AnimatedPressable>;
}

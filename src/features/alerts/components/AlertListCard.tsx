import { Text, View } from "react-native";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { RouteAlert } from "@/types/transit";

interface AlertListCardProps {
  alert: RouteAlert;
  onPress: () => void;
}

export function AlertListCard({ alert, onPress }: AlertListCardProps) {
  const tone =
    alert.severity === "High" ? "danger" : alert.severity === "Medium" ? "warning" : "success";

  return (
    <AnimatedPressable onPress={onPress}>
      <Card className="gap-4 p-5">
        <View className="flex-row items-start justify-between gap-4">
          <View className="flex-1">
            <Text className="text-[18px] font-bold text-ink">{alert.title}</Text>
            <Text className="mt-1 text-[14px] text-muted">{alert.routeLabel}</Text>
          </View>
          <Chip label={alert.severity} tone={tone} />
        </View>
        <Text className="text-[14px] leading-5 text-muted">{alert.summary}</Text>
        <View className="rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">Action</Text>
          <Text className="mt-2 text-[16px] font-semibold text-ink">{alert.recommendation}</Text>
        </View>
      </Card>
    </AnimatedPressable>
  );
}

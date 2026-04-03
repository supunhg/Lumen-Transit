import { Text, View } from "react-native";

import { Card } from "@/components/ui/Card";

interface DecisionComparisonCardProps {
  title: string;
  eta: string;
  cost: string;
}

export function DecisionComparisonCard({ title, eta, cost }: DecisionComparisonCardProps) {
  return (
    <Card className="gap-4 p-5">
      <Text className="text-[20px] font-bold text-ink">{title}</Text>
      <View className="flex-row gap-3">
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">Arrival</Text>
          <Text className="mt-2 text-[24px] font-bold text-ink">{eta}</Text>
        </View>
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">Cost</Text>
          <Text className="mt-2 text-[24px] font-bold text-ink">{cost}</Text>
        </View>
      </View>
    </Card>
  );
}

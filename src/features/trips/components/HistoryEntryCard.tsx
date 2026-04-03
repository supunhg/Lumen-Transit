import { Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { TripHistoryEntry } from "@/types/transit";

interface HistoryEntryCardProps {
  entry: TripHistoryEntry;
}

export function HistoryEntryCard({ entry }: HistoryEntryCardProps) {
  return (
    <Card className="gap-4 p-5">
      <View className="flex-row items-start justify-between gap-4">
        <View className="flex-1">
          <Text className="text-[18px] font-bold text-ink">{entry.routeLabel}</Text>
          <Text className="mt-1 text-[14px] text-muted">{entry.timestampLabel}</Text>
        </View>
        <View className={`rounded-full px-3 py-2 ${entry.tone === "success" ? "bg-green-50" : entry.tone === "warning" ? "bg-amber-50" : "bg-primarySoft"}`}>
          <Text className={`text-[12px] font-semibold ${entry.tone === "success" ? "text-success" : entry.tone === "warning" ? "text-warning" : "text-primary"}`}>
            {entry.decisionLabel}
          </Text>
        </View>
      </View>
      <View className="flex-row gap-3">
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">ETA</Text>
          <Text className="mt-2 text-[20px] font-bold text-ink">{entry.etaLabel}</Text>
        </View>
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">Cost</Text>
          <Text className="mt-2 text-[20px] font-bold text-ink">{entry.costLabel}</Text>
        </View>
      </View>
      <Text className="text-[14px] font-semibold text-muted">{entry.savedLabel}</Text>
    </Card>
  );
}

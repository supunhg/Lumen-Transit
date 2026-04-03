import { Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { ProfileSummary } from "@/types/transit";

interface ProfileSummaryCardProps {
  summary: ProfileSummary;
}

export function ProfileSummaryCard({ summary }: ProfileSummaryCardProps) {
  return (
    <Card className="gap-4 bg-primary p-6">
      <View>
        <Text className="text-[14px] font-semibold text-white/75">Commuter profile</Text>
        <Text className="mt-2 text-[28px] font-bold text-white">{summary.commuterType}</Text>
      </View>
      <View className="rounded-3xl bg-white/10 px-4 py-4">
        <Text className="text-[13px] font-semibold text-white/70">Main routes</Text>
        <Text className="mt-2 text-[16px] font-semibold text-white">
          {summary.mainRoutes.join(" • ")}
        </Text>
      </View>
      <Text className="text-[15px] text-white/85">
        {summary.decisionStyle} • Fallback: {summary.preferredFallbackLabel}
      </Text>
    </Card>
  );
}

import { Text, View } from "react-native";

import { Card } from "@/components/ui/Card";

interface OutcomePanelProps {
  headline: string;
  eta: string;
}

export function OutcomePanel({ headline, eta }: OutcomePanelProps) {
  return (
    <Card className="gap-5 bg-primary">
      <View>
        <Text className="text-[14px] font-semibold text-white/75">Current status</Text>
        <Text className="text-[30px] font-bold text-white">{headline}</Text>
      </View>
      <View className="rounded-3xl bg-white/10 px-4 py-4">
        <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-white/70">ETA</Text>
        <Text className="mt-2 text-[34px] font-bold text-white">{eta}</Text>
      </View>
    </Card>
  );
}

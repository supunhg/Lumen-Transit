import { Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { toneClasses } from "@/design/theme";
import { Tone } from "@/types/transit";

interface DetailStatCardProps {
  label: string;
  value: string;
  tone?: Tone;
}

export function DetailStatCard({ label, value, tone = "primary" }: DetailStatCardProps) {
  const toneClass = toneClasses(tone);

  return (
    <Card className="flex-1 gap-3 p-5">
      <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">{label}</Text>
      <View className={`rounded-3xl px-4 py-4 ${toneClass.softBg}`}>
        <Text className={`text-[24px] font-bold ${toneClass.text}`}>{value}</Text>
      </View>
    </Card>
  );
}

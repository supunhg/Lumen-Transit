import { Text, View } from "react-native";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";

interface SettingRowProps {
  label: string;
  value: string;
  onPress?: () => void;
}

export function SettingRow({ label, value, onPress }: SettingRowProps) {
  const content = (
    <View className="flex-row items-center justify-between gap-4 rounded-3xl bg-canvas px-4 py-4">
      <Text className="text-[15px] font-semibold text-ink">{label}</Text>
      <Text className="text-[14px] font-semibold text-muted">{value}</Text>
    </View>
  );

  if (!onPress) {
    return content;
  }

  return <AnimatedPressable onPress={onPress}>{content}</AnimatedPressable>;
}

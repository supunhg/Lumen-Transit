import { Text, View } from "react-native";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";

interface OptionCardProps {
  title: string;
  subtitle: string;
  selected?: boolean;
  onPress: () => void;
}

export function OptionCard({ title, subtitle, selected, onPress }: OptionCardProps) {
  return (
    <AnimatedPressable
      className={`rounded-card border px-5 py-5 ${selected ? "border-primary bg-primarySoft" : "border-border bg-white"}`}
      onPress={onPress}
    >
      <View className="gap-2">
        <Text className="text-[18px] font-bold text-ink">{title}</Text>
        <Text className="text-[14px] leading-5 text-muted">{subtitle}</Text>
      </View>
    </AnimatedPressable>
  );
}

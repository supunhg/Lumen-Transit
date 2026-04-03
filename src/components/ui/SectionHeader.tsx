import { Text, View } from "react-native";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onPressAction?: () => void;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onPressAction
}: SectionHeaderProps) {
  return (
    <View className="flex-row items-end justify-between gap-4">
      <View className="flex-1">
        <Text className="text-[22px] font-bold text-ink">{title}</Text>
        {subtitle ? <Text className="mt-1 text-[14px] leading-5 text-muted">{subtitle}</Text> : null}
      </View>
      {actionLabel && onPressAction ? (
        <AnimatedPressable onPress={onPressAction}>
          <Text className="text-[14px] font-semibold text-primary">{actionLabel}</Text>
        </AnimatedPressable>
      ) : null}
    </View>
  );
}

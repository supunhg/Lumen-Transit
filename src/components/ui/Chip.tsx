import { Text } from "react-native";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";
import { toneClasses } from "@/design/theme";
import { Tone } from "@/types/transit";
import { cn } from "@/utils/cn";

interface ChipProps {
  label: string;
  tone?: Tone;
  onPress?: () => void;
  className?: string;
}

export function Chip({ label, tone = "primary", onPress, className }: ChipProps) {
  const toneClass = toneClasses(tone);

  return (
    <AnimatedPressable
      accessibilityRole={onPress ? "button" : undefined}
      className={cn(
        "rounded-full border px-3 py-2",
        toneClass.softBg,
        toneClass.border,
        className
      )}
      onPress={onPress}
    >
      <Text className={cn("font-semibold text-[12px]", toneClass.text)}>{label}</Text>
    </AnimatedPressable>
  );
}

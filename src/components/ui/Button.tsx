import { ActivityIndicator, Text, ViewStyle } from "react-native";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";
import { cn } from "@/utils/cn";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled,
  loading,
  className
}: ButtonProps) {
  const isPrimary = variant === "primary";
  const isSecondary = variant === "secondary";
  const shadowStyle: ViewStyle | undefined = isPrimary
    ? {
        shadowColor: "#14213D",
        shadowOpacity: 0.12,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4
      }
    : undefined;

  return (
    <AnimatedPressable
      accessibilityRole="button"
      className={cn(
        "min-h-[58px] items-center justify-center rounded-button px-5",
        isPrimary && "bg-primary",
        isSecondary && "border border-primary/10 bg-white",
        variant === "ghost" && "bg-primarySoft",
        disabled && "opacity-60",
        className
      )}
      disabled={disabled || loading}
      onPress={onPress}
      style={shadowStyle}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? "#FFFFFF" : "#1746A2"} />
      ) : (
        <Text
          className={cn(
            "font-semibold text-[16px]",
            isPrimary ? "text-white" : "text-primary",
            variant === "ghost" && "text-ink"
          )}
        >
          {label}
        </Text>
      )}
    </AnimatedPressable>
  );
}

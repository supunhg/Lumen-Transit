import { PropsWithChildren } from "react";
import { View, ViewStyle } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { cn } from "@/utils/cn";

interface CardProps extends PropsWithChildren {
  className?: string;
  elevated?: boolean;
}

export function Card({ children, className, elevated = true }: CardProps) {
  const shadowStyle: ViewStyle | undefined = elevated
    ? {
        shadowColor: "#14213D",
        shadowOpacity: 0.08,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 10 },
        elevation: 4
      }
    : undefined;

  return (
    <Animated.View entering={FadeInDown.duration(350)}>
      <View
        className={cn(
          "rounded-card border border-border/70 bg-white p-5",
          className
        )}
        style={shadowStyle}
      >
        {children}
      </View>
    </Animated.View>
  );
}

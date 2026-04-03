import { PropsWithChildren, ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import { gradients } from "@/design/tokens";
import { cn } from "@/utils/cn";

interface ScreenShellProps extends PropsWithChildren {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  action?: ReactNode;
  footer?: ReactNode;
  contentClassName?: string;
}

export function ScreenShell({
  children,
  title,
  subtitle,
  eyebrow,
  action,
  footer,
  contentClassName
}: ScreenShellProps) {
  return (
    <LinearGradient className="flex-1" colors={gradients.background}>
      <SafeAreaView className="flex-1">
        <View className="absolute inset-0">
          <View className="absolute -left-20 top-12 h-48 w-48 rounded-full bg-primary/6" />
          <View className="absolute right-0 top-44 h-64 w-64 rounded-full bg-canvasSoft/80" />
        </View>
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-row items-start justify-between pt-4">
            <View className="flex-1 pr-4">
              {eyebrow ? <Text className="mb-2 text-[13px] font-semibold text-primary">{eyebrow}</Text> : null}
              <Text className="text-[32px] font-bold leading-[38px] text-ink">{title}</Text>
              {subtitle ? <Text className="mt-3 text-[15px] leading-6 text-muted">{subtitle}</Text> : null}
            </View>
            {action}
          </View>

          <View className={cn("mt-8 gap-4", contentClassName)}>{children}</View>
        </ScrollView>
        {footer ? <View className="border-t border-border/60 bg-white/90 px-5 py-4">{footer}</View> : null}
      </SafeAreaView>
    </LinearGradient>
  );
}

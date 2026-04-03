import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";

import { Card } from "@/components/ui/Card";
import { colors } from "@/design/tokens";
import { formatMinutes, formatRelativeSeconds } from "@/utils/format";

interface TrackingVisualizerProps {
  etaMinutes: number;
  progress: number;
  status: string;
  confidence: string;
  lastUpdatedSeconds: number;
}

export function TrackingVisualizer({
  etaMinutes,
  progress,
  status,
  confidence,
  lastUpdatedSeconds
}: TrackingVisualizerProps) {
  const pulse = useSharedValue(0.7);
  const position = useSharedValue(progress);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1, { duration: 950, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [pulse]);

  useEffect(() => {
    position.value = withTiming(progress, { duration: 600 });
  }, [position, progress]);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
    transform: [{ scale: 0.85 + pulse.value * 0.3 }]
  }));

  const busStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value * 235 }]
  }));

  return (
    <Card className="gap-5">
      <View className="rounded-3xl bg-canvas px-5 py-5">
        <View className="mb-6">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">ETA</Text>
          <Text className="mt-2 text-[40px] font-bold text-ink">{formatMinutes(etaMinutes)}</Text>
        </View>
        <View className="relative h-24 justify-center">
          <View className="h-3 rounded-full bg-primary/10" />
          <View className="absolute left-0 right-0 flex-row justify-between">
            {[0, 1, 2, 3].map((index) => (
              <View key={index} className="h-4 w-4 rounded-full bg-white border border-primary/15" />
            ))}
          </View>
          <Animated.View
            className="absolute left-0 top-7 h-10 w-10 items-center justify-center rounded-full bg-primary"
            style={busStyle}
          >
            <Text className="text-[18px]">🚌</Text>
            <Animated.View
              className="absolute inset-0 rounded-full border border-primary"
              style={[pulseStyle, { borderColor: colors.primary }]}
            />
          </Animated.View>
        </View>
      </View>
      <View className="gap-3 rounded-3xl bg-primarySoft px-5 py-4">
        <View className="flex-row justify-between">
          <Text className="text-[13px] font-semibold text-muted">Status</Text>
          <Text className="text-[15px] font-semibold text-ink">{status}</Text>
        </View>
        <View className="flex-row justify-between">
          <Text className="text-[13px] font-semibold text-muted">Confidence</Text>
          <Text className="text-[15px] font-semibold text-ink">{confidence}</Text>
        </View>
        <View className="flex-row justify-between">
          <Text className="text-[13px] font-semibold text-muted">Updated</Text>
          <Text className="text-[15px] font-semibold text-ink">
            {formatRelativeSeconds(lastUpdatedSeconds)}
          </Text>
        </View>
      </View>
    </Card>
  );
}

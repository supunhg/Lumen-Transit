import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";
import { Card } from "@/components/ui/Card";

interface NavigationCardProps {
  title: string;
  subtitle: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  onPress: () => void;
  badge?: string;
}

export function NavigationCard({
  title,
  subtitle,
  icon,
  onPress,
  badge
}: NavigationCardProps) {
  return (
    <AnimatedPressable onPress={onPress}>
      <Card className="gap-4 p-5">
        <View className="flex-row items-start justify-between gap-4">
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primarySoft">
            <MaterialCommunityIcons color="#1746A2" name={icon} size={24} />
          </View>
          {badge ? (
            <View className="rounded-full bg-primarySoft px-3 py-2">
              <Text className="text-[12px] font-semibold text-primary">{badge}</Text>
            </View>
          ) : null}
        </View>
        <View>
          <Text className="text-[19px] font-bold text-ink">{title}</Text>
          <Text className="mt-1 text-[14px] leading-5 text-muted">{subtitle}</Text>
        </View>
      </Card>
    </AnimatedPressable>
  );
}

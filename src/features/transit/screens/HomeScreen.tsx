import { useState } from "react";
import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { RoutePickerSheet } from "@/features/transit/components/RoutePickerSheet";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";

interface HomeScreenProps {
  onCheckRoute: () => void;
}

export function HomeScreen({ onCheckRoute }: HomeScreenProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const { route, routes, selectRoute } = useTransitJourney();

  return (
    <>
      <ScreenShell
        eyebrow="Good morning, Kavindu"
        subtitle="Where are you going?"
        title="Lumen Transit"
        footer={<Button label="Check Route" onPress={onCheckRoute} />}
      >
        <AnimatedPressable
          accessibilityRole="button"
          className="rounded-card border border-border bg-white px-5 py-5 shadow-float"
          onPress={() => setPickerOpen(true)}
        >
          <View className="flex-row items-center gap-4">
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primarySoft">
              <MaterialCommunityIcons color="#1746A2" name="map-marker-outline" size={24} />
            </View>
            <View className="flex-1">
              <Text className="text-[13px] font-semibold uppercase tracking-[0.8px] text-muted">
                Route search
              </Text>
              <Text className="mt-1 text-[20px] font-bold text-ink">{route.label}</Text>
            </View>
            <MaterialCommunityIcons color="#5D6B82" name="chevron-right" size={24} />
          </View>
        </AnimatedPressable>

        <Card className="gap-4">
          <Text className="text-[20px] font-bold text-ink">Recent routes</Text>
          {routes.map((recentRoute) => {
            const active = recentRoute.id === route.id;

            return (
              <AnimatedPressable
                key={recentRoute.id}
                accessibilityRole="button"
                className={`rounded-3xl border px-4 py-4 ${active ? "border-primary bg-primarySoft" : "border-border bg-canvas"}`}
                onPress={() => selectRoute(recentRoute.id)}
              >
                <View>
                  <Text className="text-[18px] font-bold text-ink">{recentRoute.label}</Text>
                  <Text className="mt-1 text-[14px] text-muted">
                    {active ? "Selected route" : `Typical fare Rs. ${recentRoute.baseFare}`}
                  </Text>
                </View>
              </AnimatedPressable>
            );
          })}
        </Card>
      </ScreenShell>

      <RoutePickerSheet
        onClose={() => setPickerOpen(false)}
        onSelectRoute={(selectedRoute) => selectRoute(selectedRoute.id)}
        open={pickerOpen}
        selectedRouteId={route.id}
      />
    </>
  );
}

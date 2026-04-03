import { useState } from "react";
import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { AnimatedPressable } from "@/components/ui/AnimatedPressable";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { NavigationCard } from "@/components/ui/NavigationCard";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RoutePickerSheet } from "@/features/transit/components/RoutePickerSheet";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { SavedRouteCard } from "@/features/trips/components/SavedRouteCard";

interface HomeScreenProps {
  onCheckRoute: () => void;
  onOpenTrips?: () => void;
  onOpenAlerts?: () => void;
}

export function HomeScreen({ onCheckRoute, onOpenTrips, onOpenAlerts }: HomeScreenProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const { route, selectRoute, appSnapshot } = useTransitJourney();
  const savedRoutes = appSnapshot.savedRoutes.slice(0, 2);
  const leadAlert = appSnapshot.alerts[0];

  return (
    <>
      <ScreenShell
        eyebrow="Good morning, Kavindu"
        subtitle="Your next bus, fallback, and confidence in one place."
        title="Lumen Transit"
        footer={<Button label="Check Route" onPress={onCheckRoute} />}
      >
        <AnimatedPressable
          accessibilityRole="button"
          className="rounded-card border border-border bg-white px-5 py-5"
          onPress={() => setPickerOpen(true)}
        >
          <View className="flex-row items-center gap-4">
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primarySoft">
              <MaterialCommunityIcons color="#1746A2" name="map-marker-outline" size={24} />
            </View>
            <View className="flex-1">
              <Text className="text-[13px] font-semibold uppercase tracking-[0.8px] text-muted">
                Selected route
              </Text>
              <Text className="mt-1 text-[20px] font-bold text-ink">{route.label}</Text>
            </View>
            <MaterialCommunityIcons color="#5D6B82" name="chevron-right" size={24} />
          </View>
        </AnimatedPressable>

        <Card className="gap-5 bg-primary p-6">
          <View className="flex-row items-start justify-between gap-4">
            <View className="flex-1">
              <Text className="text-[14px] font-semibold text-white/75">
                {appSnapshot.homeDashboard.selectedRouteLabel}
              </Text>
              <Text className="mt-2 text-[40px] font-bold text-white">
                {appSnapshot.homeDashboard.nextBusLabel}
              </Text>
            </View>
            <Chip
              label={`Confidence: ${appSnapshot.homeDashboard.confidenceLabel}`}
              tone="success"
              className="border-white/20 bg-white/15"
            />
          </View>
          <Text className="text-[17px] font-semibold text-white">
            {appSnapshot.homeDashboard.recommendationLine}
          </Text>
          <View className="flex-row gap-3">
            <View className="flex-1 rounded-3xl bg-white/10 px-4 py-4">
              <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-white/70">
                Corridor health
              </Text>
              <Text className="mt-2 text-[20px] font-bold text-white">
                {appSnapshot.homeDashboard.corridorHealth}
              </Text>
            </View>
            <View className="flex-1 rounded-3xl bg-white/10 px-4 py-4">
              <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-white/70">
                Best window
              </Text>
              <Text className="mt-2 text-[20px] font-bold text-white">{route.bestDepartureWindow}</Text>
            </View>
          </View>
        </Card>

        <SectionHeader
          actionLabel={onOpenTrips ? "Open Trips" : undefined}
          onPressAction={onOpenTrips}
          subtitle="Regular routes you can jump back into."
          title="Saved routes"
        />

        {savedRoutes.map((savedRoute) => (
          <SavedRouteCard
            key={savedRoute.id}
            onPress={() => selectRoute(savedRoute.routeId)}
            route={savedRoute}
          />
        ))}

        <SectionHeader subtitle="Important route signals at a glance." title="Quick actions" />

        <View className="gap-4">
          {leadAlert ? (
            <NavigationCard
              badge={leadAlert.severity}
              icon="alert-outline"
              onPress={onOpenAlerts ?? onCheckRoute}
              subtitle={leadAlert.summary}
              title={leadAlert.title}
            />
          ) : null}
          <NavigationCard
            badge={appSnapshot.departureRecommendation.confidenceWindow}
            icon="clock-outline"
            onPress={onOpenTrips ?? onCheckRoute}
            subtitle={appSnapshot.departureRecommendation.note}
            title="Trip Planner"
          />
        </View>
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

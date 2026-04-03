import { Text } from "react-native";

import { Card } from "@/components/ui/Card";
import { OptionCard } from "@/components/ui/OptionCard";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { AlertType } from "@/types/transit";

const alertTypeOptions: Array<{ id: AlertType; title: string; subtitle: string }> = [
  { id: "corridor", title: "Corridor alerts", subtitle: "Route health and lane conditions." },
  { id: "weather", title: "Rain delay alerts", subtitle: "Weather-driven disruption notices." },
  { id: "low-confidence", title: "Low confidence alerts", subtitle: "Weaker ETA reliability windows." },
  { id: "congestion", title: "Congestion notices", subtitle: "Traffic build-up on key corridors." }
];

export function AlertPreferencesScreen() {
  const { routes, alertRouteIds, enabledAlertTypes, toggleAlertRoute, toggleAlertType } =
    useTransitJourney();

  return (
    <ScreenShell subtitle="Choose routes and notices to follow." title="Alert Preferences">
      <SectionHeader subtitle="Routes to monitor closely." title="Monitored routes" />
      {routes.map((route) => (
        <OptionCard
          key={route.id}
          onPress={() => toggleAlertRoute(route.id)}
          selected={alertRouteIds.includes(route.id)}
          subtitle={route.corridorName}
          title={route.label}
        />
      ))}

      <SectionHeader subtitle="Pick the notices you want." title="Alert types" />
      {alertTypeOptions.map((option) => (
        <OptionCard
          key={option.id}
          onPress={() => toggleAlertType(option.id)}
          selected={enabledAlertTypes.includes(option.id)}
          subtitle={option.subtitle}
          title={option.title}
        />
      ))}

      <Card className="gap-3 p-5">
        <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">
          Active setup
        </Text>
        <Text className="text-[18px] font-bold text-ink">
          {alertRouteIds.length} routes • {enabledAlertTypes.length} alert types
        </Text>
      </Card>
    </ScreenShell>
  );
}

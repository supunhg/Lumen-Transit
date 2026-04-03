import { useMemo, useState } from "react";
import { Text } from "react-native";

import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { OptionCard } from "@/components/ui/OptionCard";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { buildPlannerRecommendation } from "@/features/transit/simulation/engine";

const arrivalOptions = [
  { label: "8:30 AM", minutes: 8 * 60 + 30 },
  { label: "9:00 AM", minutes: 9 * 60 },
  { label: "6:30 PM", minutes: 18 * 60 + 30 }
];

export function TripPlannerScreen() {
  const { route, scenario, userPreferenceMode } = useTransitJourney();
  const [targetArrivalMinutes, setTargetArrivalMinutes] = useState(arrivalOptions[1].minutes);
  const planner = useMemo(
    () => buildPlannerRecommendation(route, scenario, userPreferenceMode, targetArrivalMinutes),
    [route, scenario, targetArrivalMinutes, userPreferenceMode]
  );

  return (
    <ScreenShell subtitle="Pick an arrival target and leave with a buffer." title="Trip Planner">
      <SectionHeader subtitle={`Planning for ${route.label}.`} title="Target arrival" />
      {arrivalOptions.map((option) => (
        <OptionCard
          key={option.minutes}
          onPress={() => setTargetArrivalMinutes(option.minutes)}
          selected={option.minutes === targetArrivalMinutes}
          subtitle="Use this as your arrival target."
          title={option.label}
        />
      ))}

      <Card className="gap-4 bg-primary p-6">
        <InfoRow label="Suggested departure" value={planner.suggestedDepartureLabel} />
        <InfoRow label="Target arrival" value={planner.targetArrivalLabel} />
        <InfoRow label="Confidence window" value={planner.confidenceWindow} />
      </Card>

      <Card className="gap-3 p-5">
        <SectionHeader subtitle="How the route looks right now." title={planner.title} />
        <Text className="text-[15px] leading-6 text-muted">{planner.note}</Text>
      </Card>
    </ScreenShell>
  );
}

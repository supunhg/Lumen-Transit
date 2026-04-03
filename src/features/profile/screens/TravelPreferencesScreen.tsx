import { Text } from "react-native";

import { Card } from "@/components/ui/Card";
import { OptionCard } from "@/components/ui/OptionCard";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { RideProvider, UserPreferenceMode } from "@/types/transit";

const preferenceModes: Array<{ id: UserPreferenceMode; title: string; subtitle: string }> = [
  { id: "budget-first", title: "Budget-first", subtitle: "Wait more often to save money." },
  { id: "balanced", title: "Balanced", subtitle: "Keep time and cost in balance." },
  { id: "speed-first", title: "Speed-first", subtitle: "Switch sooner when time matters." }
];

const waitOptions = [8, 12, 18];
const fallbackOptions: Array<{ id: RideProvider; title: string; subtitle: string }> = [
  { id: "pickme", title: "PickMe", subtitle: "Best match rate on busy corridors." },
  { id: "uber", title: "Uber", subtitle: "Usually steadier pricing." },
  { id: "tuk", title: "Tuk", subtitle: "Quickest street-side fallback." }
];

export function TravelPreferencesScreen() {
  const {
    userPreferenceMode,
    setUserPreferenceMode,
    maxAcceptableWait,
    setMaxAcceptableWait,
    preferredFallbackRide,
    setPreferredFallbackRide
  } = useTransitJourney();

  return (
    <ScreenShell subtitle="Tune decisions to your commute." title="Travel Preferences">
      <SectionHeader subtitle="How Lumen should weigh trade-offs." title="Decision style" />
      {preferenceModes.map((option) => (
        <OptionCard
          key={option.id}
          onPress={() => setUserPreferenceMode(option.id)}
          selected={userPreferenceMode === option.id}
          subtitle={option.subtitle}
          title={option.title}
        />
      ))}

      <SectionHeader subtitle="How long are you willing to wait?" title="Max acceptable wait" />
      <Card className="gap-3 p-5">
        {waitOptions.map((minutes) => (
          <OptionCard
            key={minutes}
            onPress={() => setMaxAcceptableWait(minutes)}
            selected={maxAcceptableWait === minutes}
            subtitle="Adjust later anytime."
            title={`${minutes} mins`}
          />
        ))}
      </Card>

      <SectionHeader subtitle="Fallback option when switching." title="Preferred ride" />
      {fallbackOptions.map((option) => (
        <OptionCard
          key={option.id}
          onPress={() => setPreferredFallbackRide(option.id)}
          selected={preferredFallbackRide === option.id}
          subtitle={option.subtitle}
          title={option.title}
        />
      ))}
    </ScreenShell>
  );
}

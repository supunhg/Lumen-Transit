import { useMemo, useState } from "react";
import { Text } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { OptionCard } from "@/components/ui/OptionCard";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { routeDefinitions } from "@/features/transit/data/routes";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { CommuterProfile, UserPreferenceMode } from "@/types/transit";

interface OnboardingScreenProps {
  onFinish: () => void;
}

const commuterProfiles: Array<{ id: CommuterProfile; title: string; subtitle: string }> = [
  { id: "Office commuter", title: "Office commuter", subtitle: "Regular weekday city travel." },
  { id: "Hybrid commuter", title: "Hybrid commuter", subtitle: "A mix of peak and off-peak travel." },
  { id: "Student commuter", title: "Student commuter", subtitle: "Cost matters, timing still matters." }
];

const preferenceModes: Array<{ id: UserPreferenceMode; title: string; subtitle: string }> = [
  { id: "budget-first", title: "Budget-first", subtitle: "Keep spend low when the bus is close." },
  { id: "balanced", title: "Balanced", subtitle: "Trade time and cost evenly." },
  { id: "speed-first", title: "Speed-first", subtitle: "Switch sooner when timing slips." }
];

export function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const {
    commuterProfile,
    setCommuterProfile,
    primaryRouteIds,
    setPrimaryRouteIds,
    userPreferenceMode,
    setUserPreferenceMode,
    completeOnboarding
  } = useTransitJourney();
  const [step, setStep] = useState(0);

  const selectedRoutes = useMemo(
    () => routeDefinitions.filter((route) => primaryRouteIds.includes(route.id)),
    [primaryRouteIds]
  );

  const handleFinish = () => {
    completeOnboarding();
    onFinish();
  };

  return (
    <ScreenShell
      eyebrow={`Step ${step + 1} of 4`}
      subtitle={
        step === 0
          ? "A calmer way to decide before you board."
          : step === 1
            ? "Pick the commuter profile that fits you best."
            : step === 2
              ? "Choose the routes you use most often."
              : "Set the decision style you want Lumen to follow."
      }
      title={step === 0 ? "Welcome to Lumen Transit" : step === 1 ? "Your commute" : step === 2 ? "Preferred routes" : "Travel style"}
      footer={
        <Card className="gap-3 border-0 bg-transparent p-0" elevated={false}>
          {step < 3 ? (
            <>
              <Button
                label={step === 0 ? "Get Started" : "Next"}
                onPress={() => setStep((currentStep) => Math.min(3, currentStep + 1))}
              />
              <Button
                label={step === 0 ? "Skip for now" : "Back"}
                onPress={step === 0 ? handleFinish : () => setStep((currentStep) => Math.max(0, currentStep - 1))}
                variant="secondary"
              />
            </>
          ) : (
            <>
              <Button label="Finish Setup" onPress={handleFinish} />
              <Button label="Back" onPress={() => setStep(2)} variant="secondary" />
            </>
          )}
        </Card>
      }
    >
      {step === 0 ? (
        <Card className="gap-4 bg-primary p-6">
          <Text className="text-[30px] font-bold text-white">Commute with more confidence.</Text>
          <Text className="text-[16px] leading-7 text-white/85">
            Track route confidence, compare fallback rides, and decide faster before the stop gets crowded.
          </Text>
        </Card>
      ) : null}

      {step === 1
        ? commuterProfiles.map((option) => (
            <OptionCard
              key={option.id}
              onPress={() => setCommuterProfile(option.id)}
              selected={commuterProfile === option.id}
              subtitle={option.subtitle}
              title={option.title}
            />
          ))
        : null}

      {step === 2
        ? routeDefinitions.map((route) => (
            <OptionCard
              key={route.id}
              onPress={() =>
                setPrimaryRouteIds(
                  primaryRouteIds.includes(route.id)
                    ? primaryRouteIds.filter((routeId) => routeId !== route.id)
                    : [...primaryRouteIds, route.id].slice(0, 4)
                )
              }
              selected={primaryRouteIds.includes(route.id)}
              subtitle={route.commonUse}
              title={route.label}
            />
          ))
        : null}

      {step === 3
        ? preferenceModes.map((option) => (
            <OptionCard
              key={option.id}
              onPress={() => setUserPreferenceMode(option.id)}
              selected={userPreferenceMode === option.id}
              subtitle={option.subtitle}
              title={option.title}
            />
          ))
        : null}

      {step > 0 ? (
        <Card className="gap-3 p-5">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">
            Current setup
          </Text>
          <Text className="text-[16px] font-semibold text-ink">{commuterProfile}</Text>
          <Text className="text-[14px] text-muted">
            {selectedRoutes.map((route) => route.label).join(" • ") || "No routes selected yet"}
          </Text>
          <Text className="text-[14px] text-muted">
            {userPreferenceMode === "budget-first"
              ? "Budget-first"
              : userPreferenceMode === "speed-first"
                ? "Speed-first"
                : "Balanced"}
          </Text>
        </Card>
      ) : null}
    </ScreenShell>
  );
}

import { View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";
import { DecisionComparisonCard } from "@/features/transit/components/DecisionComparisonCard";
import { RecommendationCard } from "@/features/transit/components/RecommendationCard";
import { useRecommendation } from "@/features/transit/hooks/useRecommendation";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { useReadyDelay } from "@/features/transit/hooks/useReadyDelay";
import { formatCurrency, formatMinutes } from "@/utils/format";

interface DecisionScreenProps {
  onWait: () => void;
  onSeeAlternatives: () => void;
}

export function DecisionScreen({ onWait, onSeeAlternatives }: DecisionScreenProps) {
  const { routeSnapshot, appSnapshot, preferredFallbackRide, maxAcceptableWait } = useTransitJourney();
  const recommendation = useRecommendation();
  const loading = useReadyDelay();

  return (
    <ScreenShell
      subtitle="Compare time and cost."
      title="What should you do?"
      footer={
        <View className="gap-3">
          <Button label="Wait for Bus" onPress={onWait} />
          <Button label="See Alternatives" onPress={onSeeAlternatives} variant="secondary" />
        </View>
      }
    >
      {loading ? (
        <>
          <Card className="gap-4">
            <SkeletonBlock height={24} width="55%" />
            <SkeletonBlock height={72} />
          </Card>
          <Card className="gap-4">
            <SkeletonBlock height={24} width="55%" />
            <SkeletonBlock height={72} />
          </Card>
        </>
      ) : (
        <>
          <DecisionComparisonCard
            cost={formatCurrency(routeSnapshot.busFare)}
            eta={formatMinutes(routeSnapshot.nextBusEta)}
            title="Wait for Bus"
          />
          <DecisionComparisonCard
            cost={formatCurrency(routeSnapshot.switchOption.cost)}
            eta={formatMinutes(routeSnapshot.switchOption.etaMinutes)}
            title="Take Tuk"
          />
          <RecommendationCard recommendation={recommendation} />
          <Card className="gap-4 p-5">
            <InfoRow label="Best departure" value={appSnapshot.departureRecommendation.suggestedDepartureLabel} />
            <InfoRow
              label="Max wait"
              value={formatMinutes(maxAcceptableWait)}
            />
            <InfoRow
              label="Fallback ride"
              value={
                preferredFallbackRide === "pickme"
                  ? "PickMe"
                  : preferredFallbackRide === "uber"
                    ? "Uber"
                    : "Tuk"
              }
            />
          </Card>
        </>
      )}
    </ScreenShell>
  );
}

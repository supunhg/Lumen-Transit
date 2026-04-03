import { View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { SkeletonBlock } from "@/components/ui/SkeletonBlock";
import { DetailStatCard } from "@/features/transit/components/DetailStatCard";
import { RouteHeroCard } from "@/features/transit/components/RouteHeroCard";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";
import { useReadyDelay } from "@/features/transit/hooks/useReadyDelay";

interface RouteOverviewScreenProps {
  onViewDecision: () => void;
}

export function RouteOverviewScreen({ onViewDecision }: RouteOverviewScreenProps) {
  const { route, routeSnapshot } = useTransitJourney();
  const loading = useReadyDelay();

  return (
    <ScreenShell
      subtitle={route.corridorName}
      title={`Route ${route.code} -> ${route.destination}`}
      footer={<Button label="View Decision" onPress={onViewDecision} />}
    >
      {loading ? (
        <>
          <Card className="gap-4">
            <SkeletonBlock height={32} width="55%" />
            <SkeletonBlock height={80} />
          </Card>
          <View className="flex-row gap-3">
            <Card className="flex-1">
              <SkeletonBlock height={20} width="60%" />
            </Card>
            <Card className="flex-1">
              <SkeletonBlock height={20} width="60%" />
            </Card>
          </View>
        </>
      ) : (
        <>
          <RouteHeroCard snapshot={routeSnapshot} />
          <View className="flex-row gap-3">
            <DetailStatCard label="Typical range" tone="primary" value={routeSnapshot.typicalRangeLabel} />
            <DetailStatCard label="Crowd" tone={routeSnapshot.crowdTone} value={routeSnapshot.crowdStatus} />
          </View>
          <Card className="gap-4 p-5">
            <InfoRow label="Corridor health" value={routeSnapshot.corridorHealth} />
            <InfoRow label="Live status" value={routeSnapshot.trackingStatus} />
            <InfoRow label="Best departure" value={routeSnapshot.departureWindow} />
          </Card>
        </>
      )}
    </ScreenShell>
  );
}

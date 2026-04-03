import { Button } from "@/components/ui/Button";
import { ScreenShell } from "@/components/ui/ScreenShell";
import { TrackingVisualizer } from "@/features/transit/components/TrackingVisualizer";
import { useTrackingSimulation } from "@/features/transit/hooks/useTrackingSimulation";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";

interface LiveTrackingScreenProps {
  onConfirm: () => void;
}

export function LiveTrackingScreen({ onConfirm }: LiveTrackingScreenProps) {
  const { route, routeSnapshot, scenario } = useTransitJourney();
  const tracking = useTrackingSimulation(routeSnapshot, scenario);

  return (
    <ScreenShell
      subtitle={route.corridorName}
      title={`Bus ${route.code} is approaching`}
      footer={<Button label="Keep Waiting" onPress={onConfirm} />}
    >
      <TrackingVisualizer
        confidence={tracking.confidence}
        etaMinutes={tracking.etaMinutes}
        lastUpdatedSeconds={tracking.lastUpdatedSeconds}
        progress={tracking.progress}
        status={tracking.status}
      />
    </ScreenShell>
  );
}

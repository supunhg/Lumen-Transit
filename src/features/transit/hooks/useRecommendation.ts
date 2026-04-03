import { buildRecommendation } from "@/features/transit/simulation/engine";
import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";

export function useRecommendation() {
  const { route, scenario, routeSnapshot } = useTransitJourney();

  return buildRecommendation(routeSnapshot, route, scenario);
}

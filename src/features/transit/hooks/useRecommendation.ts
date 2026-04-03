import { useTransitJourney } from "@/features/transit/hooks/useTransitJourney";

export function useRecommendation() {
  const { appSnapshot } = useTransitJourney();

  return appSnapshot.recommendation;
}

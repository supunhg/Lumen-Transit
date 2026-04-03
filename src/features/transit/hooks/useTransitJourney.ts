import { useTransitCatalog, useTransitContext } from "@/features/transit/context/TransitProvider";
import { createTransitInputs, buildRouteSnapshot } from "@/features/transit/simulation/engine";

export function useTransitJourney() {
  const transit = useTransitContext();
  const catalog = useTransitCatalog();
  const inputs = createTransitInputs(transit.selectedRouteId, transit.activeScenarioId);
  const routeSnapshot = buildRouteSnapshot(inputs.route, inputs.scenario);
  const selectedAlternative =
    routeSnapshot.alternatives.find((option) => option.id === transit.selectedAlternativeId) ?? null;

  return {
    ...transit,
    ...catalog,
    ...inputs,
    routeSnapshot,
    selectedAlternative
  };
}

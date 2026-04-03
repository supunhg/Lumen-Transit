import { useTransitCatalog, useTransitContext } from "@/features/transit/context/TransitProvider";
import {
  buildRouteSnapshot,
  buildTransitAppSnapshot,
  createTransitInputs
} from "@/features/transit/simulation/engine";

export function useTransitJourney() {
  const transit = useTransitContext();
  const catalog = useTransitCatalog();
  const inputs = createTransitInputs(transit.selectedRouteId, transit.activeScenarioId);
  const routeSnapshot = buildRouteSnapshot(inputs.route, inputs.scenario);
  const appSnapshot = buildTransitAppSnapshot({
    route: inputs.route,
    scenario: inputs.scenario,
    preferenceMode: transit.userPreferenceMode,
    savedRouteIds: transit.savedRouteIds,
    primaryRouteIds: transit.primaryRouteIds,
    preferredFallbackRide: transit.preferredFallbackRide,
    commuterProfile: transit.commuterProfile,
    manualHistoryEntries: transit.manualHistoryEntries
  });
  const selectedAlternative =
    routeSnapshot.alternatives.find((option) => option.id === transit.selectedAlternativeId) ?? null;

  return {
    ...transit,
    ...catalog,
    ...inputs,
    routeSnapshot,
    selectedAlternative,
    appSnapshot
  };
}

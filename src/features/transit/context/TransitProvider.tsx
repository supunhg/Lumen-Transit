import { createContext, PropsWithChildren, useContext, useState } from "react";

import { routeDefinitions } from "@/features/transit/data/routes";
import { transitScenarios } from "@/features/transit/data/scenarios";
import { OutcomeMode, RideProvider } from "@/types/transit";

interface TransitContextValue {
  selectedRouteId: string;
  activeScenarioId: string;
  selectedAlternativeId: RideProvider | null;
  journeyMode: OutcomeMode | null;
  selectRoute: (routeId: string) => void;
  setScenario: (scenarioId: string) => void;
  selectAlternative: (providerId: RideProvider | null) => void;
  setJourneyMode: (mode: OutcomeMode | null) => void;
  resetJourney: () => void;
}

const TransitContext = createContext<TransitContextValue | null>(null);

export function TransitProvider({ children }: PropsWithChildren) {
  const [selectedRouteId, setSelectedRouteId] = useState(routeDefinitions[0].id);
  const [activeScenarioId, setActiveScenarioId] = useState("midday-normal");
  const [selectedAlternativeId, setSelectedAlternativeId] = useState<RideProvider | null>(null);
  const [journeyMode, setJourneyMode] = useState<OutcomeMode | null>(null);

  return (
    <TransitContext.Provider
      value={{
        selectedRouteId,
        activeScenarioId,
        selectedAlternativeId,
        journeyMode,
        selectRoute: (routeId) => {
          setSelectedRouteId(routeId);
          setJourneyMode(null);
          setSelectedAlternativeId(null);
        },
        setScenario: setActiveScenarioId,
        selectAlternative: setSelectedAlternativeId,
        setJourneyMode,
        resetJourney: () => {
          setSelectedAlternativeId(null);
          setJourneyMode(null);
          setActiveScenarioId("midday-normal");
          setSelectedRouteId(routeDefinitions[0].id);
        }
      }}
    >
      {children}
    </TransitContext.Provider>
  );
}

export function useTransitContext() {
  const value = useContext(TransitContext);

  if (!value) {
    throw new Error("useTransitContext must be used within a TransitProvider.");
  }

  return value;
}

export function useTransitCatalog() {
  return {
    routes: routeDefinitions,
    scenarios: transitScenarios
  };
}

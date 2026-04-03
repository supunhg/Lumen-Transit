import { createContext, PropsWithChildren, useContext, useMemo, useState } from "react";

import { routeDefinitions } from "@/features/transit/data/routes";
import { transitScenarios } from "@/features/transit/data/scenarios";
import {
  AlertType,
  CommuterProfile,
  OutcomeMode,
  RideProvider,
  ThemePreference,
  TripHistoryEntry,
  UserPreferenceMode
} from "@/types/transit";

interface TransitContextValue {
  selectedRouteId: string;
  activeScenarioId: string;
  selectedAlternativeId: RideProvider | null;
  journeyMode: OutcomeMode | null;
  commuterProfile: CommuterProfile;
  primaryRouteIds: string[];
  savedRouteIds: string[];
  userPreferenceMode: UserPreferenceMode;
  maxAcceptableWait: number;
  preferredFallbackRide: RideProvider;
  notificationsEnabled: boolean;
  themePreference: ThemePreference;
  alertRouteIds: string[];
  enabledAlertTypes: AlertType[];
  hasCompletedOnboarding: boolean;
  manualHistoryEntries: TripHistoryEntry[];
  selectRoute: (routeId: string) => void;
  setScenario: (scenarioId: string) => void;
  selectAlternative: (providerId: RideProvider | null) => void;
  setJourneyMode: (mode: OutcomeMode | null) => void;
  setCommuterProfile: (profile: CommuterProfile) => void;
  setPrimaryRouteIds: (routeIds: string[]) => void;
  toggleSavedRoute: (routeId: string) => void;
  setUserPreferenceMode: (mode: UserPreferenceMode) => void;
  setMaxAcceptableWait: (minutes: number) => void;
  setPreferredFallbackRide: (providerId: RideProvider) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setThemePreference: (theme: ThemePreference) => void;
  toggleAlertType: (type: AlertType) => void;
  toggleAlertRoute: (routeId: string) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  recordTripHistory: (entry: TripHistoryEntry) => void;
  resetJourney: () => void;
}

const defaultPrimaryRoutes = routeDefinitions.slice(0, 3).map((route) => route.id);
const defaultAlertTypes: AlertType[] = ["corridor", "weather", "low-confidence", "congestion"];

const TransitContext = createContext<TransitContextValue | null>(null);

export function TransitProvider({ children }: PropsWithChildren) {
  const [selectedRouteId, setSelectedRouteId] = useState(routeDefinitions[0].id);
  const [activeScenarioId, setActiveScenarioId] = useState("midday-normal");
  const [selectedAlternativeId, setSelectedAlternativeId] = useState<RideProvider | null>(null);
  const [journeyMode, setJourneyMode] = useState<OutcomeMode | null>(null);
  const [commuterProfile, setCommuterProfile] = useState<CommuterProfile>("Office commuter");
  const [primaryRouteIds, setPrimaryRouteIdsState] = useState<string[]>(defaultPrimaryRoutes);
  const [savedRouteIds, setSavedRouteIds] = useState<string[]>(defaultPrimaryRoutes);
  const [userPreferenceMode, setUserPreferenceMode] = useState<UserPreferenceMode>("balanced");
  const [maxAcceptableWait, setMaxAcceptableWait] = useState(12);
  const [preferredFallbackRide, setPreferredFallbackRide] = useState<RideProvider>("pickme");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [themePreference, setThemePreference] = useState<ThemePreference>("light");
  const [alertRouteIds, setAlertRouteIds] = useState<string[]>(defaultPrimaryRoutes.slice(0, 2));
  const [enabledAlertTypes, setEnabledAlertTypes] = useState<AlertType[]>(defaultAlertTypes);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [manualHistoryEntries, setManualHistoryEntries] = useState<TripHistoryEntry[]>([]);

  const value = useMemo<TransitContextValue>(
    () => ({
      selectedRouteId,
      activeScenarioId,
      selectedAlternativeId,
      journeyMode,
      commuterProfile,
      primaryRouteIds,
      savedRouteIds,
      userPreferenceMode,
      maxAcceptableWait,
      preferredFallbackRide,
      notificationsEnabled,
      themePreference,
      alertRouteIds,
      enabledAlertTypes,
      hasCompletedOnboarding,
      manualHistoryEntries,
      selectRoute: (routeId) => {
        setSelectedRouteId(routeId);
        setJourneyMode(null);
        setSelectedAlternativeId(null);
      },
      setScenario: setActiveScenarioId,
      selectAlternative: setSelectedAlternativeId,
      setJourneyMode,
      setCommuterProfile,
      setPrimaryRouteIds: (routeIds) => {
        const nextRouteIds = routeIds.length > 0 ? routeIds : [routeDefinitions[0].id];
        setPrimaryRouteIdsState(nextRouteIds);
        setSavedRouteIds((current) => Array.from(new Set([...current, ...nextRouteIds])));
        setAlertRouteIds((current) => Array.from(new Set([...current, ...nextRouteIds])).slice(0, 4));
        if (!nextRouteIds.includes(selectedRouteId)) {
          setSelectedRouteId(nextRouteIds[0]);
        }
      },
      toggleSavedRoute: (routeId) => {
        setSavedRouteIds((current) => {
          if (current.includes(routeId)) {
            const next = current.filter((id) => id !== routeId);
            return next.length > 0 ? next : [routeDefinitions[0].id];
          }

          return [...current, routeId];
        });
      },
      setUserPreferenceMode,
      setMaxAcceptableWait,
      setPreferredFallbackRide,
      setNotificationsEnabled,
      setThemePreference,
      toggleAlertType: (type) => {
        setEnabledAlertTypes((current) => {
          if (current.includes(type)) {
            const next = current.filter((entry) => entry !== type);
            return next.length > 0 ? next : [type];
          }

          return [...current, type];
        });
      },
      toggleAlertRoute: (routeId) => {
        setAlertRouteIds((current) => {
          if (current.includes(routeId)) {
            const next = current.filter((id) => id !== routeId);
            return next.length > 0 ? next : [routeDefinitions[0].id];
          }

          return [...current, routeId];
        });
      },
      completeOnboarding: () => setHasCompletedOnboarding(true),
      resetOnboarding: () => setHasCompletedOnboarding(false),
      recordTripHistory: (entry) => {
        setManualHistoryEntries((current) => [entry, ...current].slice(0, 6));
      },
      resetJourney: () => {
        setSelectedAlternativeId(null);
        setJourneyMode(null);
        setSelectedRouteId(primaryRouteIds[0] ?? routeDefinitions[0].id);
      }
    }),
    [
      activeScenarioId,
      alertRouteIds,
      commuterProfile,
      enabledAlertTypes,
      hasCompletedOnboarding,
      journeyMode,
      manualHistoryEntries,
      maxAcceptableWait,
      notificationsEnabled,
      preferredFallbackRide,
      primaryRouteIds,
      savedRouteIds,
      selectedAlternativeId,
      selectedRouteId,
      themePreference,
      userPreferenceMode
    ]
  );

  return <TransitContext.Provider value={value}>{children}</TransitContext.Provider>;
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

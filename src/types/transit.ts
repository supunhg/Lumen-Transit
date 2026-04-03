export type ConfidenceLevel = "High" | "Medium" | "Low";
export type TimeOfDayScenario = "morning" | "midday" | "evening";
export type DayType = "weekday" | "weekend";
export type TrafficLevel = "low" | "moderate" | "high" | "severe";
export type WeatherCondition = "clear" | "cloudy" | "rain" | "heavy-rain";
export type CrowdLevel = "light" | "moderate" | "busy" | "packed";
export type RideProvider = "pickme" | "uber" | "tuk";
export type RecommendationMode = "wait" | "switch";
export type OutcomeMode = "wait" | "ride";
export type CorridorHealth = "Stable" | "Moderate" | "Volatile";
export type DisruptionSeverity = "Low" | "Medium" | "High";
export type AlertType = "corridor" | "weather" | "low-confidence" | "congestion";
export type UserPreferenceMode = "budget-first" | "speed-first" | "balanced";
export type CommuterProfile = "Office commuter" | "Hybrid commuter" | "Student commuter";
export type ThemePreference = "system" | "light";
export type Tone = "primary" | "success" | "warning" | "danger";

export interface RouteDefinition {
  id: string;
  code: string;
  destination: string;
  origin: string;
  label: string;
  corridorName: string;
  bestDepartureWindow: string;
  commonUse: string;
  keyStops: string[];
  accentTone: Tone;
  baseWaitEta: number;
  baseFare: number;
  pickMeBaseEta: number;
  pickMeBaseCost: number;
  uberBaseEta: number;
  uberBaseCost: number;
  tukBaseEta: number;
  tukBaseCost: number;
  corridorBias: number;
}

export interface TransitScenario {
  id: string;
  name: string;
  description: string;
  timeOfDay: TimeOfDayScenario;
  dayType: DayType;
  trafficLevel: TrafficLevel;
  weatherCondition: WeatherCondition;
  crowdLevel: CrowdLevel;
  corridorHealth: CorridorHealth;
  busDelayFactor: number;
  rideDemandFactor: number;
  reliability: number;
  trackingPattern: number[];
}

export interface TransitInputs {
  route: RouteDefinition;
  scenario: TransitScenario;
}

export interface AlternativeRide {
  id: RideProvider;
  name: string;
  etaMinutes: number;
  cost: number;
  accent: Tone;
  description: string;
}

export interface RouteSnapshot {
  nextBusEta: number;
  etaRange: [number, number];
  confidence: ConfidenceLevel;
  crowdStatus: string;
  crowdTone: Tone;
  busFare: number;
  typicalRangeLabel: string;
  overviewMessage: string;
  trackingStatus: string;
  lastUpdatedLabel: string;
  switchOption: AlternativeRide;
  alternatives: AlternativeRide[];
  corridorHealth: CorridorHealth;
  corridorTone: Tone;
  departureWindow: string;
}

export interface Recommendation {
  mode: RecommendationMode;
  headline: string;
  title: string;
  summary: string;
  supportingText: string;
  costDelta: number;
  timeDelta: number;
}

export interface TrackingSnapshot {
  etaMinutes: number;
  progress: number;
  status: string;
  confidence: ConfidenceLevel;
  lastUpdatedSeconds: number;
}

export interface HomeDashboard {
  selectedRouteLabel: string;
  nextBusLabel: string;
  confidenceLabel: string;
  recommendationLine: string;
  corridorHealth: CorridorHealth;
  confidenceTone: Tone;
  corridorTone: Tone;
}

export interface SavedRouteSummary {
  id: string;
  routeId: string;
  label: string;
  note: string;
  nextBusLabel: string;
  confidence: ConfidenceLevel;
  recommendationLine: string;
  windowLabel: string;
  isFavorite: boolean;
}

export interface TripHistoryEntry {
  id: string;
  routeId: string;
  routeLabel: string;
  decisionLabel: string;
  etaLabel: string;
  costLabel: string;
  savedLabel: string;
  timestampLabel: string;
  tone: Tone;
}

export interface WeeklyInsight {
  id: string;
  label: string;
  value: string;
  detail: string;
  tone: Tone;
}

export interface DepartureRecommendation {
  title: string;
  suggestedDepartureLabel: string;
  targetArrivalLabel: string;
  confidenceWindow: string;
  note: string;
}

export interface BestDepartureWindow {
  id: string;
  label: string;
  confidence: ConfidenceLevel;
  note: string;
}

export interface RouteAlert {
  id: string;
  type: AlertType;
  severity: DisruptionSeverity;
  title: string;
  summary: string;
  recommendation: string;
  routeId: string;
  routeLabel: string;
  corridorName: string;
  timestampLabel: string;
}

export interface ProfileSummary {
  commuterType: CommuterProfile;
  mainRoutes: string[];
  decisionStyle: string;
  preferredFallbackLabel: string;
}

export interface TravelPreferenceSettings {
  mode: UserPreferenceMode;
  maxAcceptableWait: number;
  fallbackRide: RideProvider;
  notificationsEnabled: boolean;
  themePreference: ThemePreference;
}

export interface AlertPreferenceSettings {
  routeIds: string[];
  enabledTypes: AlertType[];
}

export interface TransitAppSnapshot {
  homeDashboard: HomeDashboard;
  recommendation: Recommendation;
  savedRoutes: SavedRouteSummary[];
  tripHistory: TripHistoryEntry[];
  weeklyInsights: WeeklyInsight[];
  departureRecommendation: DepartureRecommendation;
  bestDepartureWindows: BestDepartureWindow[];
  alerts: RouteAlert[];
  profileSummary: ProfileSummary;
}

export type ConfidenceLevel = "High" | "Medium" | "Low";
export type TimeOfDayScenario = "morning" | "midday" | "evening";
export type TrafficLevel = "low" | "moderate" | "high" | "severe";
export type WeatherCondition = "clear" | "cloudy" | "rain" | "heavy-rain";
export type CrowdLevel = "light" | "moderate" | "busy" | "packed";
export type RideProvider = "pickme" | "uber" | "tuk";
export type RecommendationMode = "wait" | "switch";
export type OutcomeMode = "wait" | "ride";
export type Tone = "primary" | "success" | "warning" | "danger";

export interface RouteDefinition {
  id: string;
  code: string;
  destination: string;
  label: string;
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
  trafficLevel: TrafficLevel;
  weatherCondition: WeatherCondition;
  crowdLevel: CrowdLevel;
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

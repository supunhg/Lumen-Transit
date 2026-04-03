import { TransitScenario } from "@/types/transit";

export const transitScenarios: TransitScenario[] = [
  {
    id: "morning-rush",
    name: "Morning Rush",
    description: "Busy inbound commute with steady demand.",
    timeOfDay: "morning",
    dayType: "weekday",
    trafficLevel: "high",
    weatherCondition: "clear",
    crowdLevel: "busy",
    corridorHealth: "Moderate",
    busDelayFactor: 1.15,
    rideDemandFactor: 1.2,
    reliability: 0.82,
    trackingPattern: [0, -1, 0, -1]
  },
  {
    id: "midday-normal",
    name: "Midday Normal",
    description: "Balanced midday movement with strong confidence.",
    timeOfDay: "midday",
    dayType: "weekday",
    trafficLevel: "moderate",
    weatherCondition: "clear",
    crowdLevel: "moderate",
    corridorHealth: "Stable",
    busDelayFactor: 1,
    rideDemandFactor: 1,
    reliability: 0.92,
    trackingPattern: [0, -1, 0, -1]
  },
  {
    id: "evening-congestion",
    name: "Evening Congestion",
    description: "Heavy return traffic with slower turnarounds.",
    timeOfDay: "evening",
    dayType: "weekday",
    trafficLevel: "severe",
    weatherCondition: "cloudy",
    crowdLevel: "packed",
    corridorHealth: "Volatile",
    busDelayFactor: 1.35,
    rideDemandFactor: 1.25,
    reliability: 0.76,
    trackingPattern: [0, 0, -1, 0]
  },
  {
    id: "heavy-rain",
    name: "Heavy Rain",
    description: "Rain is reducing pace and weakening corridor confidence.",
    timeOfDay: "evening",
    dayType: "weekday",
    trafficLevel: "high",
    weatherCondition: "heavy-rain",
    crowdLevel: "busy",
    corridorHealth: "Volatile",
    busDelayFactor: 1.45,
    rideDemandFactor: 1.35,
    reliability: 0.62,
    trackingPattern: [1, 0, -1, 0]
  },
  {
    id: "low-confidence-route",
    name: "Low Confidence Route",
    description: "Signal quality is softer than normal on this corridor.",
    timeOfDay: "midday",
    dayType: "weekday",
    trafficLevel: "high",
    weatherCondition: "rain",
    crowdLevel: "busy",
    corridorHealth: "Volatile",
    busDelayFactor: 1.25,
    rideDemandFactor: 1.1,
    reliability: 0.48,
    trackingPattern: [1, 0, -1, 0]
  },
  {
    id: "recommended-wait",
    name: "Recommended Wait",
    description: "The bus is close enough to stay with the cheaper option.",
    timeOfDay: "midday",
    dayType: "weekday",
    trafficLevel: "moderate",
    weatherCondition: "clear",
    crowdLevel: "moderate",
    corridorHealth: "Stable",
    busDelayFactor: 0.95,
    rideDemandFactor: 1.05,
    reliability: 0.94,
    trackingPattern: [0, -1, 0, -1]
  },
  {
    id: "recommended-switch",
    name: "Recommended Switch",
    description: "The route is delayed enough that rides become faster.",
    timeOfDay: "evening",
    dayType: "weekday",
    trafficLevel: "severe",
    weatherCondition: "clear",
    crowdLevel: "packed",
    corridorHealth: "Volatile",
    busDelayFactor: 1.55,
    rideDemandFactor: 1.12,
    reliability: 0.58,
    trackingPattern: [0, 0, -1, 0]
  }
];

export function getScenarioById(scenarioId?: string) {
  return transitScenarios.find((scenario) => scenario.id === scenarioId) ?? transitScenarios[1];
}

import { TransitScenario } from "@/types/transit";

export const transitScenarios: TransitScenario[] = [
  {
    id: "morning-rush",
    name: "Morning Rush",
    description: "Busy commute window with growing queues toward the city.",
    timeOfDay: "morning",
    trafficLevel: "high",
    weatherCondition: "clear",
    crowdLevel: "busy",
    busDelayFactor: 1.15,
    rideDemandFactor: 1.2,
    reliability: 0.82,
    trackingPattern: [0, -1, 0, -1]
  },
  {
    id: "midday-normal",
    name: "Midday Normal",
    description: "Balanced conditions with stable bus movement and moderate demand.",
    timeOfDay: "midday",
    trafficLevel: "moderate",
    weatherCondition: "clear",
    crowdLevel: "moderate",
    busDelayFactor: 1,
    rideDemandFactor: 1,
    reliability: 0.92,
    trackingPattern: [0, -1, 0, -1]
  },
  {
    id: "evening-congestion",
    name: "Evening Congestion",
    description: "Heavy return traffic slows buses and compresses ride availability.",
    timeOfDay: "evening",
    trafficLevel: "severe",
    weatherCondition: "cloudy",
    crowdLevel: "packed",
    busDelayFactor: 1.35,
    rideDemandFactor: 1.25,
    reliability: 0.76,
    trackingPattern: [0, 0, -1, 0]
  },
  {
    id: "heavy-rain",
    name: "Heavy Rain",
    description: "Rain is disrupting lane speeds and making arrivals less predictable.",
    timeOfDay: "evening",
    trafficLevel: "high",
    weatherCondition: "heavy-rain",
    crowdLevel: "busy",
    busDelayFactor: 1.45,
    rideDemandFactor: 1.35,
    reliability: 0.62,
    trackingPattern: [1, 0, -1, 0]
  },
  {
    id: "low-confidence-route",
    name: "Low Confidence Route",
    description: "Signal quality is weak and arrival estimates are moving around.",
    timeOfDay: "midday",
    trafficLevel: "high",
    weatherCondition: "rain",
    crowdLevel: "busy",
    busDelayFactor: 1.25,
    rideDemandFactor: 1.1,
    reliability: 0.48,
    trackingPattern: [1, 0, -1, 0]
  },
  {
    id: "recommended-wait",
    name: "Recommended Wait",
    description: "The bus is close enough that switching is not worth the extra spend.",
    timeOfDay: "midday",
    trafficLevel: "moderate",
    weatherCondition: "clear",
    crowdLevel: "moderate",
    busDelayFactor: 0.95,
    rideDemandFactor: 1.05,
    reliability: 0.94,
    trackingPattern: [0, -1, 0, -1]
  },
  {
    id: "recommended-switch",
    name: "Recommended Switch",
    description: "Buses are delayed enough that a ride becomes clearly faster.",
    timeOfDay: "evening",
    trafficLevel: "severe",
    weatherCondition: "clear",
    crowdLevel: "packed",
    busDelayFactor: 1.55,
    rideDemandFactor: 1.12,
    reliability: 0.58,
    trackingPattern: [0, 0, -1, 0]
  }
];

export function getScenarioById(scenarioId?: string) {
  return transitScenarios.find((scenario) => scenario.id === scenarioId) ?? transitScenarios[1];
}

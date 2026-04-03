import { RouteDefinition } from "@/types/transit";

export const routeDefinitions: RouteDefinition[] = [
  {
    id: "138-colombo",
    code: "138",
    destination: "Colombo",
    origin: "Homagama",
    label: "138 -> Colombo",
    corridorName: "High Level Road",
    bestDepartureWindow: "7:15 AM - 7:35 AM",
    commonUse: "Office commute",
    keyStops: ["Nugegoda", "Kirulapone", "Town Hall"],
    accentTone: "primary",
    baseWaitEta: 11,
    baseFare: 50,
    pickMeBaseEta: 4,
    pickMeBaseCost: 320,
    uberBaseEta: 5.6,
    uberBaseCost: 290,
    tukBaseEta: 4.8,
    tukBaseCost: 300,
    corridorBias: 0
  },
  {
    id: "120-pettah",
    code: "120",
    destination: "Pettah",
    origin: "Kesbewa",
    label: "120 -> Pettah",
    corridorName: "Old Road Corridor",
    bestDepartureWindow: "7:05 AM - 7:25 AM",
    commonUse: "Market trips",
    keyStops: ["Boralesgamuwa", "Pamankada", "Pettah"],
    accentTone: "success",
    baseWaitEta: 9,
    baseFare: 40,
    pickMeBaseEta: 4.5,
    pickMeBaseCost: 280,
    uberBaseEta: 6.2,
    uberBaseCost: 250,
    tukBaseEta: 5,
    tukBaseCost: 260,
    corridorBias: -1
  },
  {
    id: "154-maharagama",
    code: "154",
    destination: "Maharagama",
    origin: "Kirulapone",
    label: "154 -> Maharagama",
    corridorName: "Delkanda Link",
    bestDepartureWindow: "5:20 PM - 5:45 PM",
    commonUse: "After-work return",
    keyStops: ["Delkanda", "Nugegoda", "Maharagama"],
    accentTone: "warning",
    baseWaitEta: 10,
    baseFare: 45,
    pickMeBaseEta: 5,
    pickMeBaseCost: 300,
    uberBaseEta: 6.4,
    uberBaseCost: 270,
    tukBaseEta: 5.5,
    tukBaseCost: 280,
    corridorBias: 1
  },
  {
    id: "177-kollupitiya",
    code: "177",
    destination: "Kollupitiya",
    origin: "Kaduwela",
    label: "177 -> Kollupitiya",
    corridorName: "Parliament Approach",
    bestDepartureWindow: "6:45 AM - 7:05 AM",
    commonUse: "Early city run",
    keyStops: ["Battaramulla", "Borella", "Kollupitiya"],
    accentTone: "danger",
    baseWaitEta: 13,
    baseFare: 55,
    pickMeBaseEta: 5.2,
    pickMeBaseCost: 360,
    uberBaseEta: 6.8,
    uberBaseCost: 330,
    tukBaseEta: 5.8,
    tukBaseCost: 340,
    corridorBias: 2
  }
];

export function getRouteById(routeId?: string) {
  return routeDefinitions.find((route) => route.id === routeId) ?? routeDefinitions[0];
}

export function getRoutesByIds(routeIds: string[]) {
  return routeDefinitions.filter((route) => routeIds.includes(route.id));
}

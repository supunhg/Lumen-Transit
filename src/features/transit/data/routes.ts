import { RouteDefinition } from "@/types/transit";

export const routeDefinitions: RouteDefinition[] = [
  {
    id: "138-colombo",
    code: "138",
    destination: "Colombo",
    label: "138 -> Colombo",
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
    label: "120 -> Pettah",
    baseWaitEta: 9,
    baseFare: 40,
    pickMeBaseEta: 4.5,
    pickMeBaseCost: 280,
    uberBaseEta: 6.2,
    uberBaseCost: 250,
    tukBaseEta: 5,
    tukBaseCost: 260,
    corridorBias: -1
  }
];

export function getRouteById(routeId?: string) {
  return routeDefinitions.find((route) => route.id === routeId) ?? routeDefinitions[0];
}

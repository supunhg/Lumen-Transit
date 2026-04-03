import { router } from "expo-router";

import { LiveTrackingScreen } from "@/features/transit/screens/LiveTrackingScreen";

export default function TrackingRoute() {
  return <LiveTrackingScreen onConfirm={() => router.push("/outcome")} />;
}

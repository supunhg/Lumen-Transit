import { router } from "expo-router";

import { HomeScreen } from "@/features/transit/screens/HomeScreen";

export default function HomeRoute() {
  return <HomeScreen onCheckRoute={() => router.push("/route-overview")} />;
}

import { Stack } from "expo-router";

export default function HomeStackLayout() {
  return <Stack screenOptions={{ headerShown: false, animation: "fade_from_bottom" }} />;
}

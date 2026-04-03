import "../global.css";

import { useEffect } from "react";
import { Text } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import {
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold
} from "@expo-google-fonts/plus-jakarta-sans";

import { colors } from "@/design/tokens";
import { TransitProvider } from "@/features/transit/context/TransitProvider";

void SplashScreen.preventAutoHideAsync();

const TextWithDefaults = Text as typeof Text & {
  defaultProps?: {
    style?: unknown;
  };
};

if (!TextWithDefaults.defaultProps) {
  TextWithDefaults.defaultProps = {};
}

TextWithDefaults.defaultProps.style = [{ color: colors.ink, fontFamily: "PlusJakartaSans_500Medium" }];

export default function RootLayout() {
  const [loaded] = useFonts({
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold
  });

  useEffect(() => {
    if (loaded) {
      void SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <TransitProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade_from_bottom"
        }}
      />
    </TransitProvider>
  );
}

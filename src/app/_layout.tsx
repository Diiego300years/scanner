import FontAwesome from "@expo/vector-icons/FontAwesome";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { useColorScheme } from "@/src/components/useColorScheme";
import { SessionProvider, useSession } from "../contexts/ctx";

export { ErrorBoundary } from "expo-router";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    SpaceMono: require("@/src/assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  // Wyrzuć błąd jeśli załadowanie fontów się nie powiodło
  useEffect(() => {
    if (fontError) throw fontError;
  }, [fontError]);

  // Ukryj splash screen dopiero po załadowaniu fontów
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  // Czekaj na załadowanie fontów
  if (!fontsLoaded) {
    return null;
  }

  // Dopiero teraz opakowuj w SessionProvider i renderuj RootLayoutNav
  return (
    <SessionProvider>
      <RootLayoutNav />
    </SessionProvider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { session, isLoading } = useSession();

  // Czekaj na załadowanie stanu autentykacji (ale splash screen już jest ukryty)
  if (isLoading) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Protected Routes - dostępne tylko dla zalogowanych */}
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: "modal" }} />
          {/* NOWA LINIA - dodaj slot_try */}
          <Stack.Screen name="(details)" options={{ headerShown: false }} />
          <Stack.Screen name="slot_try" options={{ headerShown: false }} />
          <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        </Stack.Protected>

        {/* Public Routes - dostępne tylko dla niezalogowanych */}
        <Stack.Protected guard={!session}>
          <Stack.Screen name="sign-in" options={{ title: "Zaloguj się" }} />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}

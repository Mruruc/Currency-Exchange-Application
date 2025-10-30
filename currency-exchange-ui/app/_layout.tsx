import { AuthProvider } from "@/context/ AuthProvider";
import { useAuth } from "@/context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot, SplashScreen, useRouter, useSegments } from "expo-router";
import { useCallback, useEffect } from "react";
import { View } from "react-native";

SplashScreen.preventAutoHideAsync();

const InnerRouterGuard = () => {
  const { isAuthenticated, isReady } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const isInAuthGroup = segments[0] === "(auth)";

    if (isAuthenticated && isInAuthGroup) {
      router.replace("/(app)");
    } else if (!isAuthenticated && !isInAuthGroup) {
      router.replace("/(auth)");
    }
  }, [isAuthenticated, segments, isReady, router]);

  const onLayoutRootView = useCallback(async () => {
    if (isReady) {
      await SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <Slot />
    </View>
  );
};

const queryClient = new QueryClient();

const RootLayout = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <InnerRouterGuard />
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default RootLayout;

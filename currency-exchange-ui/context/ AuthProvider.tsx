import {
  APP_SCHEME,
  AUTH_SCOPES,
  KEYCLOAK_BASE,
  KEYCLOAK_CLIENT_ID,
  REDIRECT_PATH,
} from "@/config/auth";
import { AuthContext, AuthContextValue, UserInfo } from "@/context/AuthContext";
import { clearTokens, loadTokens, saveTokens } from "@/services/authStorage";
import {
  exchangeCodeAsync,
  makeRedirectUri,
  refreshAsync,
  useAuthRequest,
} from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";

const discovery = {
  authorizationEndpoint: `${KEYCLOAK_BASE}/protocol/openid-connect/auth`,
  tokenEndpoint: `${KEYCLOAK_BASE}/protocol/openid-connect/token`,
  endSessionEndpoint: `${KEYCLOAK_BASE}/protocol/openid-connect/logout`,
  userInfoEndpoint: `${KEYCLOAK_BASE}/protocol/openid-connect/userinfo`,
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | undefined>(undefined);
  const [isReady, setIsReady] = useState(false);

  // 1. Create the redirect URI
  const redirectUri = makeRedirectUri({
    scheme: APP_SCHEME,
    path: REDIRECT_PATH,
  });

  // 2. Setup the authentication request hook for SIGN IN
  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: KEYCLOAK_CLIENT_ID,
      scopes: AUTH_SCOPES.split(" "),
      redirectUri,
      usePKCE: true,
      extraParams: { prompt: "consent" },
    },
    discovery
  );

  // 4. Helper function to clear the session
  const clearSession = useCallback(async () => {
    await clearTokens();
    setAccessToken(null);
    setRefreshToken(null);
    setIdToken(null);
    setExpiresAt(undefined);
    setUserInfo(null);
  }, []);

  // 5. Helper function to fetch user info
  const fetchUserInfo = async (token: string) => {
    try {
      const userInfoResponse = await fetch(discovery.userInfoEndpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (userInfoResponse.ok) {
        setUserInfo(await userInfoResponse.json());
      }
    } catch (error) {
      console.error("Failed to fetch user info", error);
    }
  };

  // 6. Token refresh logic
  const refreshTokens = useCallback(
    async (tokenToRefresh?: string | null): Promise<string | null> => {
      const token = tokenToRefresh || refreshToken;

      if (!token) {
        console.warn("No refresh token available to refresh.");
        return null;
      }

      try {
        const refreshedTokens = await refreshAsync(
          {
            clientId: KEYCLOAK_CLIENT_ID,
            refreshToken: token,
          },
          discovery
        );

        const {
          accessToken,
          refreshToken: newRefreshToken,
          expiresIn,
          idToken,
        } = refreshedTokens;
        const newExpiresAt = Math.floor(Date.now() / 1000) + (expiresIn ?? 300);

        await saveTokens({
          accessToken,
          refreshToken: newRefreshToken || refreshToken,
          expiresAt: newExpiresAt,
          idToken,
        });

        setAccessToken(accessToken);
        setRefreshToken(newRefreshToken || refreshToken);
        setIdToken(idToken ?? null);
        setExpiresAt(newExpiresAt);

        await fetchUserInfo(accessToken);
        return accessToken;
      } catch (err) {
        console.warn("Token refresh failed, logging out.", err);
        await clearSession();
        return null;
      }
    },
    [refreshToken, clearSession]
  );

  // 7. Load saved tokens from storage on app startup
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedTokens = await loadTokens();
        if (storedTokens.accessToken) {
          setAccessToken(storedTokens.accessToken);
          setRefreshToken(storedTokens.refreshToken);
          setIdToken(storedTokens.idToken);
          setExpiresAt(storedTokens.expiresAt);

          const now = Math.floor(Date.now() / 1000);
          if (storedTokens.expiresAt && storedTokens.expiresAt - now < 60) {
            await refreshTokens(storedTokens.refreshToken);
          } else {
            await fetchUserInfo(storedTokens.accessToken);
          }
        }
      } catch (error) {
        console.error("Failed to load initial session", error);
      } finally {
        setIsReady(true);
      }
    };

    initializeAuth();
  }, [refreshTokens]);

  // 8. Set up automatic token refreshing timer
  useEffect(() => {
    if (!expiresAt || !refreshToken) return;

    const now = Math.floor(Date.now() / 1000);
    const msUntilRefresh = Math.max((expiresAt - now - 30) * 1000, 0);

    const refreshTimerId = setTimeout(() => {
      refreshTokens().catch(() => {});
    }, msUntilRefresh);

    return () => clearTimeout(refreshTimerId);
  }, [expiresAt, refreshToken, refreshTokens]);

  // 9. Handle the token exchange
  const handleTokenExchange = useCallback(
    async (code: string, codeVerifier: string) => {
      try {
        const tokenResponse = await exchangeCodeAsync(
          {
            clientId: KEYCLOAK_CLIENT_ID,
            code,
            redirectUri,
            extraParams: {
              code_verifier: codeVerifier,
            },
          },
          discovery
        );

        const { accessToken, refreshToken, expiresIn, idToken } = tokenResponse;
        const newExpiresAt = Math.floor(Date.now() / 1000) + (expiresIn ?? 300);

        await saveTokens({
          accessToken,
          refreshToken,
          expiresAt: newExpiresAt,
          idToken,
        });

        setAccessToken(accessToken);
        setRefreshToken(refreshToken ?? null);
        setIdToken(idToken ?? null);
        setExpiresAt(newExpiresAt);

        await fetchUserInfo(accessToken);
      } catch (err: any) {
        console.error("Token exchange failed", err);
        Alert.alert("Login failed", err.message || "Unknown error");
      }
    },
    [redirectUri]
  );

  // 10. Listen for the SIGN IN response
  useEffect(() => {
    if (response) {
      if (response.type === "success" && response.params?.code && request) {
        if (request.codeVerifier) {
          handleTokenExchange(response.params.code, request.codeVerifier);
        } else {
          Alert.alert(
            "Login Failed",
            "PKCE code verifier was missing from the request."
          );
        }
      } else if (response.type === "error") {
        console.error("Auth error:", response.error);
        Alert.alert(
          "Login Failed",
          response.error?.description || "An error occurred"
        );
      }
    }
  }, [response, request, handleTokenExchange]);

  // === PUBLIC API FUNCTIONS ===

  const signIn = async () => {
    try {
      await promptAsync();
    } catch (err) {
      console.error("Sign-in error", err);
    }
  };

  const signUp = async () => {
    try {
      await promptAsync();
    } catch (err) {
      console.error("Sign-up error", err);
    }
  };

  const signOut = async () => {
    try {
      const postLogoutRedirectUri = makeRedirectUri({
        scheme: APP_SCHEME,
        path: REDIRECT_PATH,
      });

      const endSessionUrl =
        `${discovery.endSessionEndpoint}` +
        `?id_token_hint=${encodeURIComponent(idToken || "")}` +
        `&post_logout_redirect_uri=${encodeURIComponent(
          postLogoutRedirectUri
        )}`;

      await WebBrowser.openAuthSessionAsync(
        endSessionUrl,
        postLogoutRedirectUri
      );
    } catch (error) {
      console.error("Sign out failed", error);
    } finally {
      await clearSession();
    }
  };

  const getAccessToken = async () => {
    const now = Math.floor(Date.now() / 1000);
    if (expiresAt && expiresAt - now < 60) {
      // Token is expiring, return the result of the refresh
      return await refreshTokens();
    }
    // Token is valid, return it
    return accessToken;
  };

  const authContextValue: AuthContextValue = {
    userInfo,
    isAuthenticated: !!accessToken,
    isReady,
    signIn,
    signUp,
    signOut,
    getAccessToken,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {isReady ? children : null}
    </AuthContext.Provider>
  );
};

import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

// --- Configuration ---

const ACCESS_TOKEN_KEY = "auth.accessToken";
const REFRESH_TOKEN_KEY = "auth.refreshToken";
const ID_TOKEN_KEY = "auth.idToken";
const TOKEN_EXPIRES_AT_KEY = "auth.expiresAt";

// --- Token Data Interface ---

// Define a type for the token data
interface TokenData {
  accessToken: string;
  refreshToken?: string;
  idToken?: string;
  expiresAt?: number;
}

// Define the return type for loading tokens
interface LoadedTokenData {
  accessToken: string | null;
  refreshToken: string | null;
  idToken: string | null;
  expiresAt: number | undefined;
}

// --- Native Storage (SecureStore) ---

/** (Native) Saves tokens using SecureStore */
const saveTokensNative = async (data: TokenData) => {
  try {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, data.accessToken);
    if (data.refreshToken) {
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, data.refreshToken);
    }
    if (data.idToken) {
      await SecureStore.setItemAsync(ID_TOKEN_KEY, data.idToken);
    }
    if (data.expiresAt) {
      await SecureStore.setItemAsync(
        TOKEN_EXPIRES_AT_KEY,
        String(data.expiresAt)
      );
    }
  } catch (error) {
    console.error("SecureStore save error:", error);
  }
};

/** (Native) Loads tokens from SecureStore */
const loadTokensNative = async (): Promise<LoadedTokenData> => {
  try {
    const [accessToken, refreshToken, idToken, expiresAtStr] =
      await Promise.all([
        SecureStore.getItemAsync(ACCESS_TOKEN_KEY),
        SecureStore.getItemAsync(REFRESH_TOKEN_KEY),
        SecureStore.getItemAsync(ID_TOKEN_KEY),
        SecureStore.getItemAsync(TOKEN_EXPIRES_AT_KEY),
      ]);

    const expiresAt = expiresAtStr ? Number(expiresAtStr) : undefined;
    return { accessToken, refreshToken, idToken, expiresAt };
  } catch (error) {
    console.error("SecureStore load error:", error);
    return {
      accessToken: null,
      refreshToken: null,
      idToken: null,
      expiresAt: undefined,
    };
  }
};

/** (Native) Clears tokens from SecureStore */
const clearTokensNative = async () => {
  try {
    await Promise.all([
      SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
      SecureStore.deleteItemAsync(ID_TOKEN_KEY),
      SecureStore.deleteItemAsync(TOKEN_EXPIRES_AT_KEY),
    ]);
  } catch (error) {
    console.error("SecureStore clear error:", error);
  }
};

// --- Web Storage (localStorage) ---

/** (Web) Saves tokens using localStorage */
const saveTokensWeb = async (data: TokenData) => {
  try {
    localStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
    if (data.refreshToken) {
      localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
    }
    if (data.idToken) {
      localStorage.setItem(ID_TOKEN_KEY, data.idToken);
    }
    if (data.expiresAt) {
      localStorage.setItem(TOKEN_EXPIRES_AT_KEY, String(data.expiresAt));
    }
  } catch (error) {
    console.error("localStorage save error:", error);
  }
};

/** (Web) Loads tokens from localStorage */
const loadTokensWeb = async (): Promise<LoadedTokenData> => {
  try {
    const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    const idToken = localStorage.getItem(ID_TOKEN_KEY);
    const expiresAtStr = localStorage.getItem(TOKEN_EXPIRES_AT_KEY);
    const expiresAt = expiresAtStr ? Number(expiresAtStr) : undefined;
    return { accessToken, refreshToken, idToken, expiresAt };
  } catch (error) {
    console.error("localStorage load error:", error);
    return {
      accessToken: null,
      refreshToken: null,
      idToken: null,
      expiresAt: undefined,
    };
  }
};

/** (Web) Clears tokens from localStorage */
const clearTokensWeb = async () => {
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(ID_TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXPIRES_AT_KEY);
  } catch (error) {
    console.error("localStorage clear error:", error);
  }
};

// --- Public API ---

/**
 * Saves all authentication tokens.
 * Automatically uses SecureStore for native and localStorage for web.
 */
export const saveTokens = async (data: TokenData) => {
  if (Platform.OS === "web") {
    return await saveTokensWeb(data);
  } else {
    return await saveTokensNative(data);
  }
};

/**
 * Loads all authentication tokens.
 * Automatically uses SecureStore for native and localStorage for web.
 */
export const loadTokens = async (): Promise<LoadedTokenData> => {
  if (Platform.OS === "web") {
    return await loadTokensWeb();
  } else {
    return await loadTokensNative();
  }
};

/**
 * Clears all authentication tokens.
 * Automatically uses SecureStore for native and localStorage for web.
 */
export const clearTokens = async () => {
  if (Platform.OS === "web") {
    return await clearTokensWeb();
  } else {
    return await clearTokensNative();
  }
};



// export const saveTokens = async (data: {
//   accessToken: string;
//   refreshToken?: string;
//   idToken?: string;
//   expiresAt?: number;
// }) => {
//   await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, data.accessToken);
//   data?.refreshToken &&
//     (await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, data.refreshToken));
//   data?.idToken && (await SecureStore.setItemAsync(ID_TOKEN_KEY, data.idToken));
//   data?.expiresAt &&
//     (await SecureStore.setItemAsync(
//       TOKEN_EXPIRES_AT_KEY,
//       String(data.expiresAt)
//     ));
// };

// export const loadTokens = async () => {
//   const accessToken = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
//   const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
//   const idToken = await SecureStore.getItemAsync(ID_TOKEN_KEY);
//   const expiresAtStr = await SecureStore.getItemAsync(TOKEN_EXPIRES_AT_KEY);
//   const expiresAt = expiresAtStr ? Number(expiresAtStr) : undefined;
//   return { accessToken, refreshToken, idToken, expiresAt };
// };

// export const clearTokens = async () => {
//   await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
//   await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
//   await SecureStore.deleteItemAsync(ID_TOKEN_KEY);
//   await SecureStore.deleteItemAsync(TOKEN_EXPIRES_AT_KEY);
// };

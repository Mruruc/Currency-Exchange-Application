import { Platform } from "react-native";

const REALM_PATH = "realms/currency-exchange-realm";

const WEB_URL = `http://localhost:9090/${REALM_PATH}`;
const ANDROID_URL = `http://10.0.2.2:9090/${REALM_PATH}`;
const IOS_URL = `http://localhost:9090/${REALM_PATH}`;

const getKeycloakBase = () => {
  if (Platform.OS === "android") {
    return ANDROID_URL;
  }
  if (Platform.OS === "ios") {
    return IOS_URL;
  }
  return WEB_URL;
};

export const KEYCLOAK_BASE = getKeycloakBase();
export const KEYCLOAK_CLIENT_ID = "currency-exchange";
export const APP_SCHEME = "com.mr.uruc.currency.exchange";
export const REDIRECT_PATH = "(auth)/callback";
export const AUTH_SCOPES = "openid profile email offline_access";

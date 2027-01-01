import { OktaAuth } from "@okta/okta-auth-js";

export const oktaAuth = new OktaAuth({
  issuer: import.meta.env.REACT_APP_OKTA_ISSUER,
  clientId: import.meta.env.REACT_APP_OKTA_CLIENT_ID,
  redirectUri: window.location.origin + "/login/callback",
  scopes: ["email", "openid", "groups", "firstName"],
  pkce: true,
});

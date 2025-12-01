// src/constants/oidcConfig.ts

export const OIDC_AUTHORITY = "https://accounts.dev.totvs.app/accounts/api/v2";
export const BASE_API = "http://192.168.1.4:9090/rest";

export const OIDC_CLIENT_ID = "8f0644880f7d420091f834543488b610";
export const OIDC_CLIENT_SECRET = "d161dd9578374ca28ca34bfd3bf7d139";

export const OIDC_SCOPES = [
    "openid",
    "profile",
    "email",
];

export const OIDC_REDIRECT_SCHEME = "pocoidcreactnative";
export const OIDC_REDIRECT_PATH = "auth/callback";

export const USE_MINGLE = false;
export const MINGLE_SERVER = "https://mingle.totvs.com.br";
export const MINGLE_APP_ID = "5a3908248e1d980001a7f60a";
export const MINGLE_TOKEN = "TOKEN_AQUI";

// Endpoint do Protheus para troca de token OIDC -> token Protheus
export const PROTHEUS_OIDC_TOKEN_PATH =
    "api/framework/v1/authentication/oidc/token";

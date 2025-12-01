// src/services/mingle.ts
import { MINGLE_APP_ID, MINGLE_SERVER, MINGLE_TOKEN } from '@/constants/oidcConfig';

type GetAuthForOidcPayload = {
    alias: string;
    deviceUUID: string;
    appId: string;
    appToken: string;
    token: string;
};

export async function getAuthForOidcFromMingle(params: GetAuthForOidcPayload) {
    const response = await fetch(`${MINGLE_SERVER}/api/api/v1/auth/app/getAuthForOIDC`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            // Dependendo da doc do Mingle, pode precisar de Authorization, x-api-key, etc.
        },
        body: JSON.stringify({
            alias: params.alias,
            deviceUUID: params.deviceUUID,
            appId: params.appId ?? MINGLE_APP_ID,
            appToken: params.appToken ?? MINGLE_TOKEN,
            token: params.token,
        }),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Erro Mingle getAuthForOIDC: ${response.status} - ${text}`);
    }

    return response.json();
}

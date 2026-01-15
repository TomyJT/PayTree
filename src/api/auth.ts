// src/api/auth.ts
import * as Keychain from "react-native-keychain";

export async function saveTokens(accessToken: string, refreshToken: string) {
  await Keychain.setGenericPassword(
    "auth",
    JSON.stringify({ accessToken, refreshToken }),
    { service: "tokens" }
  );
}

export async function getTokens(): Promise<{ accessToken: string; refreshToken: string } | null> {
  const creds = await Keychain.getGenericPassword({ service: "tokens" });
  if (!creds) return null;
  try { return JSON.parse(creds.password); } catch { return null; }
}

export async function clearTokens() {
  await Keychain.resetGenericPassword({ service: "tokens" });
}

import { cookies, headers } from "next/headers";
import { languageCookie, storeLanguage } from "./store-language";

export async function requestLanguage() {
  const [jar, h] = await Promise.all([cookies(), headers()]);
  return storeLanguage(jar.get(languageCookie)?.value, h.get("x-vercel-ip-country"), h.get("accept-language"));
}

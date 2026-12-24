import { createHash } from "node:crypto";
import { getSupabaseServiceClient } from "@/lib/supabase-server";
import { initialOffers, normalizeOffers, type Offer } from "@/lib/parrainage";

const bucketName = "visdar-parrainage-private";
const objectName = "offers.json";
const revision = (offers: Offer[]) => createHash("sha256").update(JSON.stringify(offers)).digest("hex");
function snapshot(offers: Offer[]) { return {offers, revision: revision(offers)}; }

function missing(error: {message?: string; statusCode?: string | number} | null) {
  return !!error && (String(error.statusCode)==="404" || /\b(not found|does not exist)\b/i.test(error.message || ""));
}
export async function readOffers() {
  const client = getSupabaseServiceClient();
  if (!client) {
    if (process.env.NODE_ENV !== "production") return snapshot(initialOffers);
    throw new Error("Parrainage storage unavailable");
  }
  const bucket = await client.storage.getBucket(bucketName);
  if (bucket.error) {
    if (missing(bucket.error)) return snapshot(initialOffers);
    throw new Error("Parrainage storage unavailable");
  }
  if (bucket.data?.public !== false) throw new Error("Parrainage storage must be private");
  const {data,error} = await client.storage.from(bucketName).download(objectName, {}, {cache: "no-store"});
  if (error) {
    if (missing(error)) return snapshot(initialOffers);
    throw new Error("Parrainage storage unavailable");
  }
  return snapshot(normalizeOffers(JSON.parse(await data.text())));
}
export async function writeOffers(offers: Offer[], expectedRevision: string) {
  const client = getSupabaseServiceClient();
  if (!client) throw new Error("Parrainage storage unavailable");
  const current = await readOffers();
  if (current.revision !== expectedRevision) return null;
  let bucket = await client.storage.getBucket(bucketName);
  if (missing(bucket.error)) {
    await client.storage.createBucket(bucketName, {public:false,fileSizeLimit:2_000_000,allowedMimeTypes:["application/json"]});
    bucket = await client.storage.getBucket(bucketName);
  }
  if (bucket.error || bucket.data?.public !== false) throw new Error("Parrainage storage unavailable");
  const {error} = await client.storage.from(bucketName).upload(objectName, JSON.stringify(offers), {upsert:true,contentType:"application/json",cacheControl:"0"});
  if (error) throw new Error("Parrainage save failed");
  const saved = await readOffers();
  if (saved.revision !== revision(offers)) throw new Error("Parrainage save could not be verified");
  return saved;
}

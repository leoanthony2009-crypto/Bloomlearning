import { getStore } from "@netlify/blobs";

export default async (req) => {
  const id = (new URL(req.url).searchParams.get("id") || "").trim().toUpperCase();
  if (!/^BLL01-[A-Z2-9]{6}$/.test(id)) return Response.json({ found: false, reason: "malformed" }, { status: 404 });
  const rec = await getStore("credentials").get(id, { type: "json" });
  if (!rec) return Response.json({ found: false, reason: "unknown" }, { status: 404 });
  // Public view: only what the page shows. Records from the first release also hold an IP address, commitment and PAUSE
  // choice, and a withdrawn record holds the reason. None of that is sent.
  const pub = Object.fromEntries(["id", "status", "recipient", "issuer", "course", "courseCode", "issueDate"].map(k => [k, rec[k]]));
  return Response.json({ found: true, ...pub }, { headers: { "cache-control": "no-store" } });
};

export const config = { path: "/api/verify" };

import { getStore } from "@netlify/blobs";

// Optional registration of a completion certificate. Keeps only what the verification page shows:
// no IP address, no commitment text, no PAUSE choice.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
const newId = () => "BLL01-" + Array.from(crypto.getRandomValues(new Uint8Array(6)), b => ALPHABET[b % ALPHABET.length]).join("");

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  // The site hides registration until it names an operator and a contact. The address stays shut too, unless this is set.
  if (process.env.REGISTRATION_OPEN !== "true") return Response.json({ error: "registration closed" }, { status: 403 });
  let body; try { body = await req.json(); } catch { return Response.json({ error: "bad json" }, { status: 400 }); }
  const name = String(body?.name || "").trim().slice(0, 120);
  if (name.length < 2) return Response.json({ error: "name required" }, { status: 400 });
  const store = getStore("credentials");
  let id; for (let i = 0; i < 5; i++) { id = newId(); if (!(await store.get(id))) break; }
  await store.setJSON(id, {
    id, status: "valid", recipient: name,
    issuer: "BLOOM Learning Labs", course: "Exploring AI as a Pastoral Resource", courseCode: "BRFS-AI-PAST-01 v2.0",
    minutes: 30, issueDate: String(body.date || "").slice(0, 40), issuedAt: new Date().toISOString(),
  });
  return Response.json({ id, verifyUrl: new URL("/verify?id=" + id, req.url).toString() });
};

export const config = { path: "/api/issue" };

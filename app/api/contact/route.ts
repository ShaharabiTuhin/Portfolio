import { NextResponse } from "next/server";
import { getClient } from "@/lib/mongodb";

export const runtime = "nodejs";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (b?.website) return NextResponse.json({ ok: true }); // honeypot: bots get a silent success

  const name = String(b?.name ?? "").trim().slice(0, 100);
  const email = String(b?.email ?? "").trim().slice(0, 200);
  const message = String(b?.message ?? "").trim().slice(0, 2000);
  if (!name || !EMAIL.test(email) || message.length < 5) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const doc = { name, email, message, createdAt: new Date().toISOString() };
  const hook = process.env.N8N_WEBHOOK_URL;
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri && !hook) {
    return NextResponse.json(
      { error: "Contact form is not configured. Add MONGODB_URI or N8N_WEBHOOK_URL in Vercel Environment Variables, then redeploy." },
      { status: 503 },
    );
  }

  // Save to MongoDB and trigger the n8n workflow in parallel; succeed if either lands.
  const results = await Promise.allSettled([
    mongoUri
      ? Promise.resolve().then(() => getClient()).then((c) => c.db().collection("messages").insertOne({ ...doc }))
      : Promise.reject(new Error("MONGODB_URI not configured")),
    hook
      ? fetch(hook, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-webhook-secret": process.env.N8N_WEBHOOK_SECRET ?? "" },
          body: JSON.stringify({ source: "portfolio-contact", ...doc }),
          signal: AbortSignal.timeout(8000),
        }).then((r) => { if (!r.ok) throw new Error("n8n " + r.status); })
      : Promise.reject(new Error("N8N_WEBHOOK_URL not set")),
  ]);

  if (results.every((r) => r.status === "rejected")) {
    const failed = results.map((result, index) => ({
      service: index === 0 ? "MongoDB" : "n8n",
      errorName: result.status === "rejected" && result.reason instanceof Error ? result.reason.name : "UnknownError",
    }));
    console.error("Contact message delivery failed", failed);
    return NextResponse.json(
      { error: "Message could not be delivered. Check MONGODB_URI, MongoDB Network Access, or N8N_WEBHOOK_URL in Vercel and review the Function Logs." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}

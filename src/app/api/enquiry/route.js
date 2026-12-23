import { NextResponse } from "next/server";
import { EMAIL } from "@/data/contact";

// Sends the MAD Films enquiry form through Resend (https://resend.com).
// Needs RESEND_API_KEY and ENQUIRY_FROM (an address on a domain verified in Resend).
// Without them it answers 503 and the form opens the visitor's email app instead.
const LIMITS = { name: 100, email: 200, service: 60, budget: 100, deadline: 100, details: 4000 };

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  if (body.company_site) return NextResponse.json({ ok: true }); // hidden field: only bots fill it
  const d = Object.fromEntries(Object.entries(LIMITS).map(([k, n]) => [k, String(body[k] ?? "").trim().slice(0, n)]));
  if (!d.name || !d.details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return NextResponse.json({ error: "Please add your name, email and details" }, { status: 400 });

  const { RESEND_API_KEY: key, ENQUIRY_FROM: from } = process.env;
  if (!key || !from) return NextResponse.json({ error: "Email sending is not set up" }, { status: 503 });
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [EMAIL], reply_to: d.email,
        subject: `Project enquiry: ${d.service.replace(/[\r\n]+/g, " ")}`,
        text: Object.keys(LIMITS).map((k) => `${k}: ${d[k] || "-"}`).join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email failed:", err);
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }
}

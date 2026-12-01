import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  slug: z.string().min(2).max(64),
  name: z.string().min(2).max(120),
  phone: z.string().regex(/^01[3-9]\d{8}$/),
  message: z.string().max(500).optional().default(""),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", issues: parsed.error.issues.map((i) => i.path.join(".")) },
      { status: 422 },
    );
  }

  const lead = { ...parsed.data, at: new Date().toISOString(), source: "demo" };
  // Phase 1: forward to the owner's CRM / Telegram. Until then the lead is logged
  // so the endpoint contract stays stable and no data is silently dropped.
  console.info("[demo-lead]", JSON.stringify(lead));

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_HOME_CHANNEL;
  if (token && chat) {
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chat,
          text: `🔔 নতুন ডেমো লিড\nডেমো: ${lead.slug}\nনাম: ${lead.name}\nমোবাইল: ${lead.phone}\n${lead.message || ""}`,
        }),
      });
    } catch {
      /* lead is still accepted; notification is best-effort */
    }
  }

  return NextResponse.json({ ok: true });
}

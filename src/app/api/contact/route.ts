import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const { name, email, message } = await req.json().catch(() => ({}));
  if (!name || !email || !message || !/^\\S+@\\S+\\.\\S+$/.test(email))
    return NextResponse.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    try { await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, message }) }); }
    catch { return NextResponse.json({ error: "Could not send right now. Please try again." }, { status: 502 }); }
  } else console.log("Contact message:", { name, email, message });
  return NextResponse.json({ ok: true });
}

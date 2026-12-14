"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import SplitText from "./ui/SplitText";
export default function Contact() {
  const [status, setStatus] = useState<"idle" | "done">("idle");
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const text = [
      "New Urban Sync project enquiry",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Project details:",
      message,
    ].join("\n");
    const whatsappUrl = `https://wa.me/918075641889?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus("done");
    form.reset();
  }
  const field = "w-full rounded-2xl border border-ink/15 bg-white/70 px-5 py-4 outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/15";
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-bold md:text-6xl"><SplitText text="Tell us what you are building" /></h2>
          <p className="mt-6 max-w-sm text-lg text-ink/75">Share a few lines about your project. We reply within one working day.</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
          <input name="email" type="email" required placeholder="Email address" aria-label="Email address" className={field} />
          <textarea name="message" required rows={5} placeholder="About your project" aria-label="About your project" className={field} />
          <motion.button whileTap={{ scale: 0.96 }} className="grad-bg inline-flex items-center gap-2 rounded-full px-8 py-4 font-medium text-white shadow-lg shadow-rose/30">
            Send via WhatsApp <Send size={18} />
          </motion.button>
          <AnimatePresence mode="wait">
            {status === "done" && <motion.p key="d" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 font-medium text-violet" role="status"><CheckCircle2 size={18} /> WhatsApp opened with your message. Tap Send in WhatsApp to submit it.</motion.p>}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}

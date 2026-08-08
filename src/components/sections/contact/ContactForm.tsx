"use client";

import { useRef, type FormEvent } from "react";
import { Send } from "lucide-react";
import ElectricBorder from "@/components/bits/ElectricBorder";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.open(`mailto:azisdryaa9128@gmail.com?subject=${subject}&body=${body}`, "_blank");

    form.reset();
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          type="text"
          placeholder="Your name"
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary/50"
        />
        <input
          name="email"
          type="email"
          placeholder="Your email"
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary/50"
        />
      </div>
      <textarea
        name="message"
        placeholder="Your message"
        rows={5}
        required
        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary/50 resize-y"
      />
      <ElectricBorder color="#EAB308" speed={1} chaos={0.12} borderRadius={12} className="inline-block">
        <button
          type="submit"
          className="group flex items-center justify-center gap-2 rounded-[12px] bg-linear-to-r from-yellow-400 via-amber-400 to-yellow-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5"
        >
          Send Message
          <Send size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </ElectricBorder>
    </form>
  );
}

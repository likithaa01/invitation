"use client";

import { useState } from "react";
import { VENUE } from "@/lib/schedule";
import { Reveal, SectionHeading } from "./shared";

type Errors = { name?: string; phone?: string; attendees?: string };

export function RsvpSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [attendees, setAttendees] = useState("1");
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Please enter your name";
    if (!/^[+\d][\d\s-]{6,}$/.test(phone.trim()))
      e.phone = "Please enter a valid phone number";
    const n = Number(attendees);
    if (!Number.isInteger(n) || n < 1 || n > 20)
      e.attendees = "Please enter between 1 and 20 attendees";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const message = encodeURIComponent(
    `RSVP for Shashtiaptha Poorthi\n\nName: ${name}\nPhone: ${phone}\nAttendees: ${attendees}\n\nDate: 21 & 22 December 2026\nVenue: ${VENUE.name}, Nainamalai Adivaram, Minnampalli, Namakkal District, Tamil Nadu`,
  );

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSummary(
      `Thank you, ${name.trim()}. Your RSVP for ${attendees} ${
        Number(attendees) === 1 ? "guest" : "guests"
      } has been prepared.`,
    );
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `RSVP — Shashtiaptha Poorthi\nName: ${name}\nPhone: ${phone}\nAttendees: ${attendees}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const field =
    "w-full rounded-lg border border-gold/40 bg-[#f8efdb] px-4 py-3 text-[1rem] text-olive placeholder:text-olive/35 outline-none transition focus:border-gold focus:ring-1 focus:ring-gold/50";

  return (
    <section id="rsvp" className="px-5 py-16">
      <div className="mx-auto w-full max-w-[440px]">
        <SectionHeading
          eyebrow="R.S.V.P."
          title="We Look Forward to Celebrating With You"
        />

        <Reveal delay={0.12}>
          <form
            onSubmit={submit}
            className="gold-frame card-paper mt-8 space-y-4 rounded-xl px-5 py-6"
            noValidate
          >
            <div>
              <label
                htmlFor="rsvp-name"
                className="mb-1.5 block text-[0.68rem] uppercase tracking-[0.22em] text-gold-deep/85"
              >
                Guest Name
              </label>
              <input
                id="rsvp-name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
                className={field}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? (
                <p className="mt-1 text-sm text-[#a03c2a]">{errors.name}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="rsvp-phone"
                className="mb-1.5 block text-[0.68rem] uppercase tracking-[0.22em] text-gold-deep/85"
              >
                Phone Number
              </label>
              <input
                id="rsvp-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 00000 00000"
                autoComplete="tel"
                className={field}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone ? (
                <p className="mt-1 text-sm text-[#a03c2a]">{errors.phone}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="rsvp-attendees"
                className="mb-1.5 block text-[0.68rem] uppercase tracking-[0.22em] text-gold-deep/85"
              >
                Number of Attendees
              </label>
              <input
                id="rsvp-attendees"
                name="attendees"
                type="number"
                inputMode="numeric"
                min={1}
                max={20}
                value={attendees}
                onChange={(e) => setAttendees(e.target.value)}
                className={field}
                aria-invalid={Boolean(errors.attendees)}
              />
              {errors.attendees ? (
                <p className="mt-1 text-sm text-[#a03c2a]">{errors.attendees}</p>
              ) : null}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-b from-[#d8b45f] to-[#a97c17] px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#3d2f08] shadow-[0_12px_28px_-16px_rgba(120,90,20,0.9)] transition-transform active:scale-[0.98]"
            >
              Confirm Attendance
            </button>

            <p className="pt-1 text-center text-[0.8rem] leading-relaxed text-olive/55 italic">
              This invitation is not connected to a server — your details stay on
              your device until you choose to send them.
            </p>
          </form>
        </Reveal>

        {summary ? (
          <div className="card-paper mt-5 rounded-xl px-5 py-5 text-center">
            <p className="font-display text-[0.95rem] font-bold text-olive">
              {summary}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-olive/65">
              Nothing has been sent automatically. Send the details below to
              complete your RSVP.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/917084892461?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gradient-to-b from-[#d8b45f] to-[#a97c17] px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#3d2f08]"
              >
                Send RSVP on WhatsApp
              </a>
              <button
                type="button"
                onClick={copy}
                className="rounded-full border border-gold/50 px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-deep"
              >
                {copied ? "Copied ✓" : "Copy RSVP details"}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

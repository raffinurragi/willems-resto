"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildReservationMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLang } from "./LanguageProvider";

const initial = {
  name: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  notes: "",
};

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function ReservationModal({ isOpen, onClose }) {
  const { reservation } = siteConfig;
  const { lang, ui, tr } = useLang();
  const r = ui.reservation;
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "errName";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15)
      er.phone = "errPhone";
    if (!form.date) er.date = "errDateEmpty";
    else if (form.date < todayISO()) er.date = "errDatePast";
    if (!form.time) er.time = "errTime";
    const g = Number(form.guests);
    if (!g || g < 1 || g > reservation.maxGuests)
      er.guests = "errGuests";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const msg = (key) =>
    !key ? undefined : key === "errGuests" ? r.errGuests(reservation.maxGuests) : r[key];

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const message = buildReservationMessage(
      {
        name: form.name.trim(),
        date: form.date,
        time: form.time,
        guests: form.guests,
        notes: form.notes,
      },
      lang
    );
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-xl border border-gold/40 bg-gradient-to-br from-[#1d1a15] to-[#0f0e0c] p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,1),0_0_60px_-20px_rgba(249, 183, 100,0.35)] md:p-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={r.close}
              className="absolute right-5 top-5 text-ivory/70 transition-colors hover:text-gold"
            >
              <X size={24} />
            </button>

            <span className="eyebrow">{r.eyebrow}</span>
            <h2 id="reservation-title" className="mt-3 font-serif text-4xl font-light">
              {tr(reservation.title)}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-mute">{tr(reservation.subtitle)}</p>

            <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id="r-name" label={r.name} error={msg(errors.name)}>
                  <input
                    id="r-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder={r.namePh}
                    className="input-luxe"
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field id="r-phone" label={r.phone} error={msg(errors.phone)}>
                  <input
                    id="r-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder={r.phonePh}
                    className="input-luxe"
                  />
                </Field>
              </div>

              <Field id="r-date" label={r.date} error={msg(errors.date)}>
                <input
                  id="r-date"
                  type="date"
                  min={todayISO()}
                  value={form.date}
                  onChange={set("date")}
                  className="input-luxe"
                />
              </Field>

              <Field id="r-time" label={r.time} error={msg(errors.time)}>
                <input
                  id="r-time"
                  type="time"
                  value={form.time}
                  onChange={set("time")}
                  className="input-luxe"
                />
              </Field>

              <div className="sm:col-span-2">
                <Field id="r-guests" label={r.guests} error={msg(errors.guests)}>
                  <input
                    id="r-guests"
                    type="number"
                    min={1}
                    max={reservation.maxGuests}
                    value={form.guests}
                    onChange={set("guests")}
                    className="input-luxe"
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field id="r-notes" label={r.notes}>
                  <textarea
                    id="r-notes"
                    rows={2}
                    value={form.notes}
                    onChange={set("notes")}
                    placeholder={r.notesPh}
                    className="input-luxe resize-none"
                  />
                </Field>
              </div>

              <button type="submit" className="btn btn-gold mt-2 sm:col-span-2">
                <MessageCircle size={16} />
                {r.submit}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

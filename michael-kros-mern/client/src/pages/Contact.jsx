import { useState } from "react";
import { Mail, MapPin, Phone, Clock, Send } from "lucide-react";
import api from "../api/client.js";

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus(null);
    try {
      const { data } = await api.post("/contact", form);
      setStatus({ ok: true, text: data.message });
      setForm({ fullName: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ ok: false, text: err.response?.data?.message || "Could not send message." });
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-14">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl mb-4">Get in touch</h1>
        <p className="text-white/70 text-sm mb-10 max-w-md">
          Our horological advisors are available for inquiries, valuations, and private viewings by appointment.
        </p>
        <ul className="space-y-6 text-sm">
          <li className="flex gap-4">
            <span className="w-10 h-10 border border-gold shrink-0 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-gold" />
            </span>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold mb-1">Boutique</p>
              <p className="text-white/80">14 Rue de la Paix, Geneva 1204, Switzerland</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="w-10 h-10 border border-gold shrink-0 flex items-center justify-center">
              <Phone className="w-4 h-4 text-gold" />
            </span>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold mb-1">Phone</p>
              <p className="text-white/80">+41 22 310 4480</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="w-10 h-10 border border-gold shrink-0 flex items-center justify-center">
              <Mail className="w-4 h-4 text-gold" />
            </span>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold mb-1">Email</p>
              <p className="text-white/80">hello@michaelkros.com</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="w-10 h-10 border border-gold shrink-0 flex items-center justify-center">
              <Clock className="w-4 h-4 text-gold" />
            </span>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold mb-1">Hours</p>
              <p className="text-white/80">Mon–Sat: 10:00–19:00 (CET)</p>
            </div>
          </li>
        </ul>
        <div className="mt-12">
          <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-3">Follow us</p>
          <div className="flex flex-wrap gap-4 text-[10px] tracking-[0.2em] uppercase text-white/70">
            <a href="#" className="hover:text-gold">
              Instagram
            </a>
            <a href="#" className="hover:text-gold">
              Facebook
            </a>
            <a href="#" className="hover:text-gold">
              LinkedIn
            </a>
            <a href="#" className="hover:text-gold">
              X
            </a>
          </div>
        </div>
      </div>
      <div className="bg-card border border-white/10 p-8 rounded-sm">
        <h2 className="font-serif text-2xl mb-2">Send a message</h2>
        {status && (
          <p className={`text-sm mb-4 ${status.ok ? "text-green-400" : "text-red-400"}`}>{status.text}</p>
        )}
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-2">Full name</label>
            <input
              required
              className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
          <div>
            <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-2">Email</label>
            <input
              required
              type="email"
              className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-2">Subject</label>
            <select
              className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm text-white/80"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            >
              <option value="">Select a subject…</option>
              <option value="private-viewing">Private viewing</option>
              <option value="valuation">Valuation</option>
              <option value="service">Service & care</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-2">Message</label>
            <textarea
              required
              rows={5}
              className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm resize-none placeholder:text-white/25"
              placeholder="Tell us how we can help you…"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-gold text-black text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-gold-bright transition"
          >
            <Send className="w-4 h-4" />
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}

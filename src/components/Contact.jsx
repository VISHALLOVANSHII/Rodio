import { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { submitConsultation } from "../services/api";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await submitConsultation(form);
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-brand p-10 text-white">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Contact Us
            </p>
            <h2 className="mt-2 text-3xl font-bold">Let&apos;s start</h2>
            <p className="mt-4 text-sm text-white/70">
              Ready to ship? Reach out and our team will respond within 24
              hours.
            </p>
            <ul className="mt-8 space-y-5">
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <FaPhone className="text-accent" />
                </span>
                <div>
                  {" "}
                  <p className="text-xs text-white/60">Phone</p>
                  <p className="font-semibold">+1 (800) 555-0199</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <FaEnvelope className="text-accent" />
                </span>
                <div>
                  {" "}
                  <p className="text-xs text-white/60">Email</p>
                  <p className="font-semibold">support@rodio.com</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <FaMapMarkerAlt className="text-accent" />
                </span>
                <div>
                  {" "}
                  <p className="text-xs text-white/60">Address</p>
                  <p className="font-semibold">Indore, Vijay Nagar</p>
                </div>
              </li>
            </ul>
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop"
              alt=""
              className="absolute -bottom-4 right-4 hidden h-36 w-36 rounded-full object-cover ring-4 ring-accent sm:block"
            />
          </div>

          <div className="rounded-3xl bg-slate-100 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900">
              Get a Free Consultation
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Fill in the form and we&apos;ll get back to you shortly.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-sm font-bold text-brand transition hover:bg-accent-hover disabled:opacity-60"
              >
                {status === "loading" ? "Submitting..." : "Submit Now"}
                <HiArrowRight />
              </button>
              {status === "success" && (
                <p className="text-center text-sm font-medium text-brand">
                  Thank you! We&apos;ll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-center text-sm font-medium text-red-600">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

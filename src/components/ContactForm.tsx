"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Info, MessageCircle, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

interface ContactFormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_STATE: ContactFormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function buildContactWhatsAppMessage(data: ContactFormState): string {
  const lines = [
    "Hello Zhonglian Supply Chain,",
    "I would like to submit a business inquiry:",
    data.fullName ? `- Name: ${data.fullName}` : "",
    data.companyName ? `- Company: ${data.companyName}` : "",
    data.email ? `- Email: ${data.email}` : "",
    data.phone ? `- Phone: ${data.phone}` : "",
    data.subject ? `- Subject: ${data.subject}` : "",
    data.message ? `- Message: ${data.message}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState<ContactFormState | null>(null);

  const validate = () => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.companyName.trim()) nextErrors.companyName = "Company name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!form.subject.trim()) nextErrors.subject = "Subject is required.";
    if (!form.message.trim()) nextErrors.message = "Please enter your message.";
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(form);
  };

  const handleWhatsAppSend = () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const url = getWhatsAppUrl(buildContactWhatsAppMessage(form));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    const whatsAppHref = getWhatsAppUrl(buildContactWhatsAppMessage(submitted));

    return (
      <div className="bg-white border border-[#102B50] p-7 sm:p-9 rounded-[2px] space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#102B50] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4778]">
              Inquiry Ready
            </p>
            <h3 className="text-xl font-bold text-[#0A1D35] mt-1">
              Message Validated
            </h3>
          </div>
        </div>

        <div className="bg-[#F3F5F8] border border-[#DDE3EC] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#4A5A6E]">
          <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" />
          <p>
            <strong>Direct Delivery Option:</strong> No email backend is connected yet in this profile release. Click{" "}
            <strong>Send via WhatsApp</strong> below to transmit your formatted inquiry directly to our WhatsApp Business desk (+62 881 0241 84996).
          </p>
        </div>

        <div className="text-sm text-[#0A1D35] space-y-1 border-t border-[#DDE3EC] pt-4">
          <p>
            <span className="font-semibold">From:</span> {submitted.fullName} ({submitted.companyName})
          </p>
          <p>
            <span className="font-semibold">Subject:</span> {submitted.subject}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#15803D] text-white text-sm font-bold px-6 py-3 rounded-[2px] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setForm(INITIAL_STATE);
              setErrors({});
            }}
            className="inline-flex items-center justify-center bg-[#102B50] hover:bg-[#1B4778] text-white text-sm font-semibold px-6 py-3 rounded-[2px] transition-colors"
          >
            Reset Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#DDE3EC] p-6 sm:p-8 lg:p-10 rounded-[2px] space-y-5"
    >
      <div className="bg-[#F3F5F8] border-l-4 border-[#102B50] p-4 text-xs sm:text-sm text-[#4A5A6E]">
        Complete the fields below to validate your inquiry or send it directly to our official WhatsApp Business line (+62 881 0241 84996).
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="c-name" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Full Name *
          </label>
          <input
            id="c-name"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="c-company" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Company Name *
          </label>
          <input
            id="c-company"
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="Your company name"
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.companyName && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Email *
          </label>
          <input
            id="c-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="c-phone" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Phone *
          </label>
          <input
            id="c-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+62 ..."
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="c-subject" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
          Subject *
        </label>
        <input
          id="c-subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          placeholder="e.g., Cold Storage Inquiry / Facility Visit Request"
          className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="c-message" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
          Message *
        </label>
        <textarea
          id="c-message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Provide details regarding your storage inquiry, cargo type, or partnership request."
          className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="button"
          onClick={handleWhatsAppSend}
          className="inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#15803D] text-white font-bold text-sm px-7 py-4 rounded-[2px] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send Directly via WhatsApp</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center bg-[#102B50] hover:bg-[#1B4778] text-white font-bold text-sm px-7 py-4 rounded-[2px] transition-colors"
        >
          Validate Demo Submission
        </button>
      </div>
    </form>
  );
}

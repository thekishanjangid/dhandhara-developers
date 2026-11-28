"use client";

import { useState, FormEvent } from "react";
import { ArrowRight, Mail, AlertCircle, Info } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";
import { projects } from "@/lib/data";
import { WhatsAppIcon } from "@/components/ui/icons";

interface FormErrors {
  firstName?: string;
  phone?: string;
  email?: string;
}

export function ContactForm({ defaultProject = "" }: { defaultProject?: string }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(defaultProject);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (firstName.trim().length < 2) {
      next.firstName = "Please enter your first name (at least 2 characters).";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      next.phone = "Please enter a valid 10-digit phone number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setValidatedSummary(null);
      return;
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const lines = [
      `Hello ${COMPANY.brandName},`,
      `Name: ${fullName}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      interest ? `Project / Interest: ${interest}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    setValidatedSummary(lines.join("\n"));
  };

  const mailtoHref = validatedSummary
    ? `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
        `Enquiry from ${firstName.trim()} — ${COMPANY.brandName}`
      )}&body=${encodeURIComponent(validatedSummary)}`
    : COMPANY.contact.emailHref;

  return (
    <form className="flex flex-col gap-7" noValidate onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div className="flex flex-col gap-2 group">
          <label
            htmlFor="f-fname"
            className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate group-focus-within:text-[#C5A059] transition-colors"
          >
            First Name *
          </label>
          <input
            id="f-fname"
            type="text"
            required
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              if (errors.firstName) setErrors((prev) => ({ ...prev, firstName: undefined }));
            }}
            placeholder="Your first name"
            className="pb-3 border-b border-[#E8DDD0] focus:border-[#C5A059] focus:outline-none text-sm font-sans bg-transparent text-ink placeholder-[#C5B89A]/60 transition-colors"
          />
          {errors.firstName && (
            <p className="text-[11px] text-red-600 flex items-center gap-1.5 mt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.firstName}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 group">
          <label
            htmlFor="f-lname"
            className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate group-focus-within:text-[#C5A059] transition-colors"
          >
            Last Name
          </label>
          <input
            id="f-lname"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Your last name"
            className="pb-3 border-b border-[#E8DDD0] focus:border-[#C5A059] focus:outline-none text-sm font-sans bg-transparent text-ink placeholder-[#C5B89A]/60 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div className="flex flex-col gap-2 group">
          <label
            htmlFor="f-phone"
            className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate group-focus-within:text-[#C5A059] transition-colors"
          >
            Phone Number *
          </label>
          <input
            id="f-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder={COMPANY.contact.phoneDisplay}
            className="pb-3 border-b border-[#E8DDD0] focus:border-[#C5A059] focus:outline-none text-sm font-sans bg-transparent text-ink placeholder-[#C5B89A]/60 transition-colors"
          />
          {errors.phone && (
            <p className="text-[11px] text-red-600 flex items-center gap-1.5 mt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 group">
          <label
            htmlFor="f-email"
            className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate group-focus-within:text-[#C5A059] transition-colors"
          >
            Email Address
          </label>
          <input
            id="f-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="Optional"
            className="pb-3 border-b border-[#E8DDD0] focus:border-[#C5A059] focus:outline-none text-sm font-sans bg-transparent text-ink placeholder-[#C5B89A]/60 transition-colors"
          />
          {errors.email && (
            <p className="text-[11px] text-red-600 flex items-center gap-1.5 mt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 group">
        <label
          htmlFor="f-interest"
          className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate group-focus-within:text-[#C5A059] transition-colors"
        >
          Project / Enquiry Interest
        </label>
        <select
          id="f-interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="pb-3 border-b border-[#E8DDD0] focus:border-[#C5A059] focus:outline-none text-sm font-sans bg-transparent text-charcoal transition-colors"
        >
          <option value="">Select a project or enquiry type</option>
          {projects.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
          <option value="Book A Site Visit">Book A Site Visit</option>
          <option value="General Real Estate Consultation">General Real Estate Consultation</option>
        </select>
      </div>

      <div className="flex flex-col gap-2 group">
        <label
          htmlFor="f-msg"
          className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate group-focus-within:text-[#C5A059] transition-colors"
        >
          Message (Optional)
        </label>
        <textarea
          id="f-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your requirements..."
          className="pb-3 border-b border-[#E8DDD0] focus:border-[#C5A059] focus:outline-none text-sm font-sans bg-transparent text-ink placeholder-[#C5B89A]/60 transition-colors resize-none"
        />
      </div>

      {validatedSummary && (
        <div className="rounded-md border border-[#C5A059]/40 bg-[#FDFBF7] p-5 text-sm text-charcoal">
          <div className="flex items-start gap-2.5 mb-3">
            <Info className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-ink">
                Enquiry Validated — Backend Submission Not Configured Yet
              </p>
              <p className="text-xs text-slate mt-1 leading-relaxed">
                This website does not currently have an automated server inbox connected. Send your
                prepared enquiry directly via WhatsApp or Email below, or call{" "}
                <a href={COMPANY.contact.phoneHref} className="text-[#C5A059] font-medium underline">
                  {COMPANY.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={getWhatsAppUrl(validatedSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#25D366] text-white text-[10px] font-bold tracking-[0.18em] uppercase hover:opacity-95 transition-opacity"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" /> Send via WhatsApp
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-[#C5A059] text-ink text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#C5A059]/10 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#C5A059]" /> Send via Email
            </a>
          </div>
        </div>
      )}

      <button
        id="form-submit"
        type="submit"
        className="btn-gold py-4 text-[11px] flex items-center justify-center gap-3 rounded-md cursor-pointer"
      >
        Prepare Enquiry / Book Site Visit <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

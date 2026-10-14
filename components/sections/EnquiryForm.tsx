"use client";

import { useState, type FormEvent } from "react";
import {
  User,
  Building2,
  Phone,
  ChevronDown,
  PenLine,
  Send,
  CheckCircle2,
} from "lucide-react";

const gradeLevels = [
  "Nursery & Prep",
  "Grades 1–4",
  "Grades 5–7",
  "Grades 8–12",
  "Multiple Grade Ranges",
  "Not Sure Yet",
];

type FormState = {
  fullName: string;
  institution: string;
  phone: string;
  gradeLevel: string;
  message: string;
};

const initialState: FormState = {
  fullName: "",
  institution: "",
  phone: "",
  gradeLevel: "",
  message: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const fieldClasses =
  "border-silver-border text-ink-black placeholder:text-sage-mute/70 focus:border-maroon-plate focus:ring-maroon-plate/20 mt-2 w-full rounded-lg border bg-white py-3 pr-11 pl-4 text-sm focus:ring-2 focus:outline-none";

export default function EnquiryForm({
  initialMessage = "",
}: {
  initialMessage?: string;
}) {
  const [form, setForm] = useState<FormState>({
    ...initialState,
    message: initialMessage,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!values.institution.trim()) {
      nextErrors.institution = "School / institution is required.";
    }
    if (!values.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(values.phone.trim())) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    return nextErrors;
  }

  function handleChange(
    field: keyof FormState,
  ): (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      // {/* CLIENT TO PROVIDE: connect to backend / Formspree endpoint */}
      console.log("Enquiry submitted:", form);
      setSubmitted(true);
      setForm(initialState);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="border-leaf/30 bg-moss-tint text-forest-ink flex items-start gap-3 rounded-lg border px-6 py-8"
      >
        <CheckCircle2 className="text-leaf mt-0.5 h-5 w-5 flex-none" />
        <p>
          Thanks — we&apos;ve received your enquiry. Our team will get back to
          you shortly, usually the same day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div>
        <label
          htmlFor="fullName"
          className="text-ink-black block text-sm font-semibold"
        >
          Full Name <span className="text-maroon-plate">*</span>
        </label>
        <div className="relative">
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            value={form.fullName}
            onChange={handleChange("fullName")}
            className={fieldClasses}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          <User className="text-sage-mute pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2" />
        </div>
        {errors.fullName && (
          <p id="fullName-error" className="text-maroon-plate mt-1 text-xs">
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="institution"
          className="text-ink-black block text-sm font-semibold"
        >
          School / Institution <span className="text-maroon-plate">*</span>
        </label>
        <div className="relative">
          <input
            id="institution"
            type="text"
            placeholder="Name of your school or institution"
            value={form.institution}
            onChange={handleChange("institution")}
            className={fieldClasses}
            aria-invalid={Boolean(errors.institution)}
            aria-describedby={
              errors.institution ? "institution-error" : undefined
            }
          />
          <Building2 className="text-sage-mute pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2" />
        </div>
        {errors.institution && (
          <p id="institution-error" className="text-maroon-plate mt-1 text-xs">
            {errors.institution}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="phone"
          className="text-ink-black block text-sm font-semibold"
        >
          Phone Number <span className="text-maroon-plate">*</span>
        </label>
        <div className="relative">
          <input
            id="phone"
            type="tel"
            placeholder="Your contact number"
            value={form.phone}
            onChange={handleChange("phone")}
            className={fieldClasses}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          <Phone className="text-sage-mute pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2" />
        </div>
        {errors.phone && (
          <p id="phone-error" className="text-maroon-plate mt-1 text-xs">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="gradeLevel"
          className="text-ink-black block text-sm font-semibold"
        >
          Grade Level of Interest
        </label>
        <div className="relative">
          <select
            id="gradeLevel"
            value={form.gradeLevel}
            onChange={handleChange("gradeLevel")}
            className={`${fieldClasses} appearance-none`}
          >
            <option value="">Select grade range</option>
            {gradeLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          <ChevronDown className="text-sage-mute pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2" />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="text-ink-black block text-sm font-semibold"
        >
          Message (optional)
        </label>
        <div className="relative">
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us what you're looking for — titles, quantities, or any questions."
            value={form.message}
            onChange={handleChange("message")}
            className={`${fieldClasses} resize-none`}
          />
          <PenLine className="text-sage-mute pointer-events-none absolute right-4 bottom-4 h-4 w-4" />
        </div>
      </div>

      <button
        type="submit"
        className="bg-maroon-plate text-white-plate inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-opacity hover:opacity-90"
      >
        <Send className="h-4 w-4" />
        Send enquiry
      </button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { companyInfo } from "@/data/siteData";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  company: z.string().optional(),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(6, "Please enter a valid contact number."),
  subject: z.string().min(3, "Please specify an enquiry subject."),
  message: z
    .string()
    .min(15, "Please provide brief details about your project or enquiry."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: defaultSubject,
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    try {
      if (companyInfo.contactFormEndpoint) {
        const res = await fetch(companyInfo.contactFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          throw new Error("Unable to submit enquiry. Please try again.");
        }
      } else {
        // Fallback mailto trigger when no external form endpoint is configured
        const mailtoBody = encodeURIComponent(
          `Name: ${data.fullName}\nCompany: ${data.company || "N/A"}\nPhone: ${data.phone}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
        );
        window.location.href = `mailto:${companyInfo.email}?subject=${encodeURIComponent(
          data.subject
        )}&body=${mailtoBody}`;
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "An error occurred. Please contact us directly by email or phone."
      );
    }
  };

  if (submitted) {
    return (
      <div className="bg-ice-50 border border-navy-700/30 p-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-navy-800 mx-auto mb-4" />
        <h3 className="font-heading text-2xl font-semibold text-navy-950">
          Enquiry Prepared
        </h3>
        <p className="mt-3 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Thank you for contacting {companyInfo.name}. Our engineering team will
          respond to your enquiry promptly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-navy-800 underline underline-offset-4"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 mb-2"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            {...register("fullName")}
            className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 focus:border-navy-800 focus:outline-none"
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 mb-2"
          >
            Organization
          </label>
          <input
            id="company"
            type="text"
            {...register("company")}
            className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 focus:border-navy-800 focus:outline-none"
            placeholder="Company or consultancy"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 focus:border-navy-800 focus:outline-none"
            placeholder="name@company.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 mb-2"
          >
            Telephone / Mobile *
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 focus:border-navy-800 focus:outline-none"
            placeholder="+65 ..."
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 mb-2"
        >
          Subject *
        </label>
        <input
          id="subject"
          type="text"
          {...register("subject")}
          className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 focus:border-navy-800 focus:outline-none"
          placeholder="Tender enquiry, structural works, or consultation"
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-red-600">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 mb-2"
        >
          Project Details / Message *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 focus:border-navy-800 focus:outline-none"
          placeholder="Share your project scope, location, and target timeline..."
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-3">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2.5 bg-navy-800 hover:bg-navy-950 disabled:opacity-60 text-white text-sm font-medium px-8 py-4 transition-colors"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}

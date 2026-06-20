import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { HiOutlineCheckCircle } from "react-icons/hi";
import { BUSINESS } from "@/data/site";
import type { ContactFormValues } from "@/types";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[0-9+\s-]+$/, "Phone number can only contain digits"),
  email: z.string().email("Enter a valid email address"),
  eventType: z.string().min(1, "Please select an event type"),
  eventDate: z.string().optional(),
  message: z.string().min(10, "Tell us a little more about your event"),
});

const EVENT_TYPES = [
  "Wedding Photography",
  "Pre-Wedding Photography",
  "Engagement Photography",
  "Birthday Photography",
  "Fashion Photography",
  "Baby Photography",
  "Maternity Photography",
  "Cinematic Videography",
  "Drone Photography",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: ContactFormValues) => {
    // In production, wire this to an email/CRM API endpoint.
    const message = `Hi Vinay, I'd like to enquire about ${data.eventType}.%0AName: ${data.name}%0APhone: ${data.phone}%0AEmail: ${data.email}%0AEvent Date: ${data.eventDate || "TBD"}%0AMessage: ${data.message}`;
    window.open(`${BUSINESS.whatsappUrl.split("?")[0]}?text=${message}`, "_blank");
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="glass-card flex flex-col items-center p-10 text-center">
        <HiOutlineCheckCircle className="text-5xl text-gold" />
        <h3 className="mt-4 font-heading text-xl font-semibold text-ink-white">
          Thank You!
        </h3>
        <p className="mt-2 text-sm text-ink-gray">
          We've received your enquiry and will get back to you within 24 hours.
        </p>
        <button onClick={() => setSubmitted(false)} className="btn-outline mt-6">
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card space-y-5 p-7 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink-white">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="w-full rounded-lg border border-glass-border bg-bg/60 px-4 py-3 text-sm text-ink-white outline-none focus:border-gold"
            placeholder="Your name"
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-ink-white">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="w-full rounded-lg border border-glass-border bg-bg/60 px-4 py-3 text-sm text-ink-white outline-none focus:border-gold"
            placeholder="+91 00000 00000"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-white">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="w-full rounded-lg border border-glass-border bg-bg/60 px-4 py-3 text-sm text-ink-white outline-none focus:border-gold"
          placeholder="you@example.com"
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="eventType" className="mb-2 block text-sm font-medium text-ink-white">
            Event Type
          </label>
          <select
            id="eventType"
            {...register("eventType")}
            defaultValue=""
            className="w-full rounded-lg border border-glass-border bg-bg/60 px-4 py-3 text-sm text-ink-white outline-none focus:border-gold"
          >
            <option value="" disabled>
              Select an event type
            </option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p className="mt-1 text-xs text-red-400">{errors.eventType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="eventDate" className="mb-2 block text-sm font-medium text-ink-white">
            Event Date (Optional)
          </label>
          <input
            id="eventDate"
            type="date"
            {...register("eventDate")}
            className="w-full rounded-lg border border-glass-border bg-bg/60 px-4 py-3 text-sm text-ink-white outline-none focus:border-gold"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-white">
          Tell Us About Your Event
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message")}
          className="w-full resize-none rounded-lg border border-glass-border bg-bg/60 px-4 py-3 text-sm text-ink-white outline-none focus:border-gold"
          placeholder="Venue, guest count, style preferences, etc."
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        {isSubmitting ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}

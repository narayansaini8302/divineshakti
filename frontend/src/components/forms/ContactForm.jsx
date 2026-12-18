"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import FormStatus from "./FormStatus";

export default function ContactForm({ embedded = false }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    setStatus("loading");
    setMessage("Submitting...");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setStatus("success");
      setMessage("Thank you. Your enquiry has been submitted.");
      reset();
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Unable to submit your enquiry.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={
        embedded
          ? ""
          : "card-shadow rounded-lg border border-white/15 bg-[#2A020C] p-6 sm:p-8"
      }
    >
      <FormStatus status={status === "loading" ? null : status} message={message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          label="Full Name"
          name="fullName"
          register={register}
          error={errors.fullName}
          required
        />
        <FormInput
          label="Company Name"
          name="companyName"
          register={register}
          error={errors.companyName}
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email}
          required
        />
        <FormInput
          label="Mobile Number"
          name="phone"
          register={register}
          error={errors.phone}
          required
        />
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-bold text-[var(--heading)]">
            Subject *
          </label>
          <input
            {...register("subject", { required: "Subject is required" })}
            className="h-11 w-full rounded-md border bg-[#1B0108] text-white placeholder:text-white/40 border-white/15 px-3.5 text-sm text-[var(--heading)] focus:border-[var(--primary)] focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-rose-300">{errors.subject.message}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-bold text-[var(--heading)]">
            Enquiry Type *
          </label>
          <select
            {...register("enquiryType", { required: "Enquiry type is required" })}
            className="h-11 w-full rounded-md border bg-[#1B0108] text-white placeholder:text-white/40 border-white/15 px-3.5 text-sm text-[var(--heading)] focus:border-[var(--primary)] focus:outline-none"
          >
            <option value="">Select service</option>
            {[
              "Manpower",
              "Facility Management",
              "Material Supply",
              "Trading & Procurement",
              "Forklift Rental",
              "Forklift Repair",
              "General Enquiry",
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          {errors.enquiryType && (
            <p className="mt-1 text-xs text-rose-300">{errors.enquiryType.message}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <FormTextarea
            label="Message"
            name="message"
            register={register}
            error={errors.message}
            required
            placeholder="Tell us about your requirement"
          />
        </div>
      </div>
      <button
        disabled={status === "loading"}
        className="mt-5 rounded-md bg-[var(--btn-primary)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--btn-primary-hover)] disabled:opacity-60"
      >
        {status === "loading" ? "Submitting..." : "Send Enquiry"}
      </button>
    </form>
  );
}

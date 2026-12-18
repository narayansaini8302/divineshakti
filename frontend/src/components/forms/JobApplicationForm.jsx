"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import FormStatus from "./FormStatus";

export default function JobApplicationForm() {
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
    setMessage("Submitting application...");
    const form = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === "resume") {
        if (value?.[0]) form.append(key, value[0]);
      } else {
        form.append(key, value ?? "");
      }
    });

    try {
      const response = await fetch("/api/careers", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setStatus("success");
      setMessage("Thank you. Your application has been submitted.");
      reset();
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Unable to submit your application.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="card-shadow rounded-lg border border-white/15 bg-[#2A020C] p-6 sm:p-8"
    >
      <FormStatus status={status === "loading" ? null : status} message={message} />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormInput
          label="Full Name"
          name="fullName"
          register={register}
          error={errors.fullName}
          required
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
        <FormInput
          label="Position Applied For"
          name="position"
          register={register}
          error={errors.position}
          required
        />
        <FormInput
          label="Experience"
          name="experience"
          register={register}
          error={errors.experience}
          required
        />
        <FormInput
          label="Preferred Location"
          name="preferredLocation"
          register={register}
          error={errors.preferredLocation}
        />
        <div className="sm:col-span-2">
          <label
            htmlFor="resume"
            className="mb-2 block text-sm font-bold text-[var(--heading)]"
          >
            Resume (PDF only, max 5 MB) *
          </label>
          <input
            id="resume"
            type="file"
            accept=".pdf,application/pdf"
            {...register("resume", {
              required: "Resume is required",
              validate: {
                isPdf: (files) =>
                  !files?.[0] ||
                  files[0].type === "application/pdf" ||
                  files[0].name?.toLowerCase().endsWith(".pdf") ||
                  "Only PDF resumes are accepted",
                maxSize: (files) =>
                  !files?.[0] ||
                  files[0].size <= 5 * 1024 * 1024 ||
                  "Resume must be smaller than 5 MB",
              },
            })}
            className="w-full rounded-md border bg-[#1B0108] text-white placeholder:text-white/40 border-white/15 p-3 text-sm"
          />
          {errors.resume && (
            <p className="mt-1 text-xs text-rose-300">{errors.resume.message}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <FormTextarea
            label="Additional Message"
            name="message"
            register={register}
            error={errors.message}
          />
        </div>
      </div>
      <button
        disabled={status === "loading"}
        className="mt-6 rounded-md bg-[var(--btn-primary)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--btn-primary-hover)] disabled:opacity-60"
      >
        {status === "loading" ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}

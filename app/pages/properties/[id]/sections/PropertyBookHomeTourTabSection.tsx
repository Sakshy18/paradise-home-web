"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  date: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const defaultValues: FormData = {
  name: "Alexa Smith",
  email: "alexa.smith@example.com",
  phone: "(406) 555-0120",
  date: "2024-07-26",
  message: "",
};

function validateForm(values: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  }

  if (!values.date.trim()) {
    errors.date = "Date is required.";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required.";
  }

  return errors;
}

export function PropertyBookHomeTourTabSection() {
  const [values, setValues] = useState<FormData>(defaultValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSuccessOpen(true);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Name</span>
            <input
              type="text"
              value={values.name}
              onChange={(event) => handleChange("name", event.target.value)}
              className={`h-12 w-full border bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark outline-none ${
                errors.name ? "border-red-500" : "border-paradise-gray-200"
              }`}
            />
            {errors.name ? <span className="text-[12px] text-red-500">{errors.name}</span> : null}
          </label>

          <label className="space-y-1">
            <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Email Address</span>
            <input
              type="email"
              value={values.email}
              onChange={(event) => handleChange("email", event.target.value)}
              className={`h-12 w-full border bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark outline-none ${
                errors.email ? "border-red-500" : "border-paradise-gray-200"
              }`}
            />
            {errors.email ? <span className="text-[12px] text-red-500">{errors.email}</span> : null}
          </label>

          <label className="space-y-1">
            <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Phone Number</span>
            <input
              type="text"
              value={values.phone}
              onChange={(event) => handleChange("phone", event.target.value)}
              className={`h-12 w-full border bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark outline-none ${
                errors.phone ? "border-red-500" : "border-paradise-gray-200"
              }`}
            />
            {errors.phone ? <span className="text-[12px] text-red-500">{errors.phone}</span> : null}
          </label>

          <label className="space-y-1">
            <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Date</span>
            <input
              type="date"
              value={values.date}
              onChange={(event) => handleChange("date", event.target.value)}
              className={`h-12 w-full border bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark outline-none ${
                errors.date ? "border-red-500" : "border-paradise-gray-200"
              }`}
            />
            {errors.date ? <span className="text-[12px] text-red-500">{errors.date}</span> : null}
          </label>
        </div>

        <label className="block space-y-1">
          <span className="sr-only">Message</span>
          <textarea
            rows={5}
            maxLength={100}
            value={values.message}
            onChange={(event) => handleChange("message", event.target.value)}
            placeholder="Message"
            className={`w-full resize-none border bg-white p-4 text-[16px] font-light text-paradise-dark placeholder:text-[#a1a1a1] outline-none ${
              errors.message ? "border-red-500" : "border-paradise-gray-200"
            }`}
          />
          <div className="flex items-center justify-between">
            {errors.message ? <span className="text-[12px] text-red-500">{errors.message}</span> : <span />}
            <span className="text-right text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">
              {values.message.length}/100
            </span>
          </div>
        </label>

        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center bg-paradise-dark px-8 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white"
        >
          Book Appointment
        </button>
      </form>

      {isSuccessOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
          <div className="w-full max-w-[430px] bg-white p-6">
            <div className="relative mx-auto size-[108px]">
              <Image src="/images/svg/book-tour-popup-ring-outer.svg" alt="" aria-hidden="true" fill className="object-contain" />
              <Image src="/images/svg/book-tour-popup-ring-mid.svg" alt="" aria-hidden="true" fill className="object-contain p-[11px]" />
              <Image src="/images/svg/book-tour-popup-ring-inner.svg" alt="" aria-hidden="true" fill className="object-contain p-[22px]" />
              <Image src="/images/svg/book-tour-popup-icon.svg" alt="" aria-hidden="true" width={24} height={24} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>

            <div className="mt-6 space-y-2 text-center">
              <p className="text-[30px] leading-[1.5] text-paradise-dark">Home Tour Visit Appointment Booked</p>
              <p className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-paradise-gray-700">Your request for villa site visit is submitted successfully</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <Link
                href="/"
                className="inline-flex h-12 items-center justify-center border border-paradise-dark text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark"
              >
                Back To Home
              </Link>
              <button
                type="button"
                onClick={() => setIsSuccessOpen(false)}
                className="inline-flex h-12 items-center justify-center bg-paradise-dark text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

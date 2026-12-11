"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, CircleAlert } from "lucide-react";

type FormFields = { fullName: string; email: string; phone: string; subject: string; message: string };
type Errors = Partial<Record<keyof FormFields, string>>;
const initialForm: FormFields = { fullName: "", email: "", phone: "", subject: "", message: "" };

function validate(values: FormFields): Errors {
  const errors: Errors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  if (values.message.trim().length < 10) errors.message = "Please enter at least 10 characters.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "ready" | "error">("idle");

  function update(field: keyof FormFields, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }
    // No mail provider is configured, so never claim this message was delivered.
    setStatus("ready");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <Field label="Full name" name="fullName" value={values.fullName} onChange={(value) => update("fullName", value)} error={errors.fullName} placeholder="Your name" />
        <Field label="Email address" name="email" type="email" value={values.email} onChange={(value) => update("email", value)} error={errors.email} placeholder="you@example.com" />
      </div>
      <div className="form-row">
        <Field label="Phone number" name="phone" type="tel" value={values.phone} onChange={(value) => update("phone", value)} error={errors.phone} placeholder="Your contact number" />
        <Field label="Subject" name="subject" value={values.subject} onChange={(value) => update("subject", value)} error={errors.subject} placeholder="What would you like to discuss?" />
      </div>
      <div className="form-field">
        <label htmlFor="message">Message <span>*</span></label>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={(event) => update("message", event.target.value)} placeholder="Tell us a little about your inquiry" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
        {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
      </div>
      {status === "error" && Object.keys(errors).length > 0 && <p className="form-status form-status-error" role="alert"><CircleAlert size={18} /> Please review the highlighted fields and try again.</p>}
      {status === "ready" && <p className="form-status form-status-notice" role="status"><CheckCircle2 size={18} /> Your message is ready, but online delivery is not set up yet. It has not been sent. Please contact Sambha directly once the business phone or email is available.</p>}
      <button className="button button-dark form-submit" type="submit">Review inquiry <ArrowRight size={16} /></button>
      <p className="form-footnote">This form currently validates your details in this browser; it does not transmit or store them.</p>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
}: {
  label: string;
  name: keyof FormFields;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder: string;
  type?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <div className="form-field">
      <label htmlFor={name}>{label} <span>*</span></label>
      <input id={name} name={name} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      {error && <span className="field-error" id={errorId}>{error}</span>}
    </div>
  );
}
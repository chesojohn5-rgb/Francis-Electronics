import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { useState, type FormEvent } from "react";
import { business, services } from "../data/business";

type FormFields = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

const emptyFields: FormFields = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {};
  if (!fields.name.trim()) errors.name = "Please enter your full name.";
  if (!fields.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^[+()\d\s-]{7,20}$/.test(fields.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!fields.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!fields.service) errors.service = "Please choose a service.";
  if (!fields.message.trim()) errors.message = "Please tell us a little about your enquiry.";
  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState<FormFields>(emptyFields);
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [submitError, setSubmitError] = useState("");

  const updateField = (field: keyof FormFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError("");
    setWhatsappUrl("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    setSubmitError("");
    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const message = [
      "Hello, I would like to make an electrical enquiry.",
      "",
      `Customer name: ${fields.name.trim()}`,
      `Customer phone: ${fields.phone.trim()}`,
      `Customer email: ${fields.email.trim()}`,
      `Service required: ${fields.service}`,
      "",
      `Enquiry: ${fields.message.trim()}`,
    ].join("\n");
    const url = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    const openedWindow = window.open(url, "_blank");
    if (openedWindow) {
      openedWindow.opener = null;
    } else {
      setSubmitError("Your browser blocked the new tab. Use the link below to open WhatsApp.");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="field-group">
          <label htmlFor="name">Full name <span>*</span></label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={fields.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
        </div>
        <div className="field-group">
          <label htmlFor="phone">Phone number <span>*</span></label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+260 ..."
            value={fields.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
        </div>
      </div>
      <div className="form-row">
        <div className="field-group">
          <label htmlFor="email">Email address <span>*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
        </div>
        <div className="field-group">
          <label htmlFor="service">Service required <span>*</span></label>
          <select
            id="service"
            name="service"
            value={fields.service}
            onChange={(event) => updateField("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
          >
            <option value="">Select a service</option>
            {services.map(({ title }) => <option key={title} value={title}>{title}</option>)}
          </select>
          {errors.service && <span className="field-error" id="service-error">{errors.service}</span>}
        </div>
      </div>
      <div className="field-group">
        <label htmlFor="message">Your message <span>*</span></label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us what you need help with..."
          value={fields.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
      </div>
      <div className="form-submit-row">
        <p className="form-required-note"><span>*</span> Required fields</p>
        <button className="button button-submit" type="submit">
          Prepare WhatsApp enquiry <ArrowRight size={16} />
        </button>
      </div>
      {submitError && <p className="submit-error" role="alert">{submitError}</p>}
      {whatsappUrl && (
        <div className="submit-success" role="status" aria-live="polite">
          <span className="success-check"><Check size={16} /></span>
          <p>
            Your message is ready in WhatsApp. Review it there and press send to
            contact Francis Electrical &amp; Electronics.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            Open WhatsApp <ExternalLink size={14} />
          </a>
        </div>
      )}
    </form>
  );
}

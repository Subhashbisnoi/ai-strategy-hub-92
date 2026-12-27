import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import { CONTACT_EMAIL, FOUNDER_PHONES } from "@/data/contact";
import { SERVICES } from "@/data/services";
import { type Enquiry, sendEnquiry } from "./sendEnquiry";

type Field = keyof Enquiry;
type Errors = Partial<Record<Field, string>>;

const NOT_SURE = "Not sure yet";

const serviceFromUrl = (params: URLSearchParams) =>
  SERVICES.find((service) => service.slug === params.get("service"))?.name;

const validate = (form: Enquiry): Errors => {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.email.trim()) errors.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Enter an email address in the form name@company.com.";
  if (!form.message.trim()) errors.message = "Tell us a little about what you need.";
  return errors;
};

const mailtoLink = (form: Enquiry) => {
  const subject = `Enquiry from ${form.name}${form.company ? `, ${form.company}` : ""}`;
  const details = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.company && `Company: ${form.company}`,
    form.phone && `Phone: ${form.phone}`,
    form.interest && `Service: ${form.interest}`,
  ].filter(Boolean);
  const body = `${form.message}\n\n${details.join("\n")}`.replace(/\r?\n/g, "\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const controlClass =
  "mt-2 block w-full rounded-md border bg-white px-4 text-[17px] text-ink transition-colors hover:border-ink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ember";

const FieldShell = ({
  id,
  label,
  required,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) => (
  <div className={className}>
    <label htmlFor={id} className="text-[17px] font-semibold">
      {label}
      {required && (
        <span aria-hidden="true" className="text-ember">
          {" "}
          *
        </span>
      )}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-base font-medium text-ember-deep">
        {error}
      </p>
    )}
  </div>
);

const ContactForm = () => {
  const [params] = useSearchParams();
  const requested = serviceFromUrl(params);
  const [form, setForm] = useState<Enquiry>({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: requested ?? "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unconfirmed">("idle");
  // State updates are not immediate, so a ref is what stops a second submit.
  const inFlight = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (requested) setForm((current) => ({ ...current, interest: requested }));
  }, [requested]);

  useEffect(() => {
    if (status !== "sent" && status !== "unconfirmed") return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (inFlight.current) return;

    const found = validate(form);
    setErrors(found);
    const firstInvalid = (Object.keys(form) as Field[]).find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
      return;
    }

    inFlight.current = true;
    setStatus("sending");
    const confirmed = await sendEnquiry({ ...form, name: form.name.trim(), email: form.email.trim() });
    inFlight.current = false;
    setStatus(confirmed ? "sent" : "unconfirmed");
  };

  /** Shared by every control, so labels, errors and values cannot drift apart. */
  const control = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: form[field],
    onChange: (event: { target: { value: string } }) => {
      if (inFlight.current) return;
      const { value } = event.target;
      setForm((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    },
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });
  const border = (field: Field) => (errors[field] ? "border-ember-deep ring-1 ring-ember-deep" : "border-muted-foreground");
  const sending = status === "sending";

  if (status === "sent") {
    return (
      <div className="rounded-lg bg-saffron p-7 text-ink md:p-12">
        <h2
          ref={resultRef}
          tabIndex={-1}
          className="max-w-[14ch] text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] outline-none"
        >
          Your message has reached us.
        </h2>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed">
          Thank you, {form.name.trim()}. We will reply to{" "}
          <span className="break-words font-semibold">{form.email.trim()}</span>.
        </p>
      </div>
    );
  }

  return (
    <div>
      <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={sending} aria-label="Write to the founders">
        <p className="text-base text-muted-foreground">
          Fields marked <span className="font-semibold text-ember">*</span> are required.
        </p>
        <div className="mt-6 grid gap-x-6 gap-y-6 sm:grid-cols-2">
          <FieldShell id="contact-name" label="Name" required error={errors.name}>
            <input
              {...control("name")}
              type="text"
              autoComplete="name"
              required
              maxLength={120}
              className={`${controlClass} h-14 ${border("name")}`}
            />
          </FieldShell>
          <FieldShell id="contact-email" label="Work email" required error={errors.email}>
            <input
              {...control("email")}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={255}
              className={`${controlClass} h-14 ${border("email")}`}
            />
          </FieldShell>
          <FieldShell id="contact-company" label="Company">
            <input
              {...control("company")}
              type="text"
              autoComplete="organization"
              maxLength={160}
              className={`${controlClass} h-14 ${border("company")}`}
            />
          </FieldShell>
          <FieldShell id="contact-phone" label="Phone (optional)">
            <input
              {...control("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={40}
              className={`${controlClass} h-14 ${border("phone")}`}
            />
          </FieldShell>
          <FieldShell id="contact-interest" label="Service" className="sm:col-span-2">
            <div className="relative">
              <select {...control("interest")} className={`${controlClass} h-14 appearance-none pr-12 ${border("interest")}`}>
                <option value="">Choose one</option>
                {SERVICES.map((service) => (
                  <option key={service.slug} value={service.name}>
                    {service.name}
                  </option>
                ))}
                <option value={NOT_SURE}>{NOT_SURE}</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </FieldShell>
          <FieldShell
            id="contact-message"
            label="What are you trying to change?"
            required
            error={errors.message}
            className="sm:col-span-2"
          >
            <textarea
              {...control("message")}
              rows={6}
              required
              className={`${controlClass} min-h-[10rem] resize-y py-3.5 leading-relaxed ${border("message")}`}
            />
          </FieldShell>
        </div>
        <button
          type="submit"
          aria-disabled={sending}
          className="group mt-8 inline-flex h-14 w-full items-center justify-center gap-3 rounded-md bg-ember px-8 text-[17px] font-semibold text-white transition-colors hover:bg-ember-deep focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-ink aria-disabled:cursor-wait aria-disabled:bg-ink sm:w-auto"
        >
          {sending ? "Sending your message" : status === "unconfirmed" ? "Try sending again" : "Send to the founders"}
          {sending ? (
            <span
              aria-hidden="true"
              className="h-5 w-5 rounded-full border-2 border-white/35 border-t-white motion-safe:animate-spin"
            />
          ) : (
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          )}
        </button>
        <p role="status" className="sr-only">
          {sending && "Sending your message."}
        </p>
      </form>

      {status === "unconfirmed" && (
        <div className="mt-8 rounded-lg bg-plum p-7 text-white md:p-10">
          <h2
            ref={resultRef}
            tabIndex={-1}
            aria-describedby="contact-unconfirmed"
            className="max-w-[20ch] text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] outline-none"
          >
            We could not confirm that your message arrived.
          </h2>
          <p id="contact-unconfirmed" className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-[#E9D5E1]">
            It may have reached us, but we got no confirmation. Everything you typed is still in the form. To be certain,
            send it by email or call one of us.
          </p>
          <div className="mt-7">
            <a
              href={mailtoLink(form)}
              className="inline-flex h-14 items-center gap-3 rounded-md bg-white px-7 text-[17px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              Email this message
            </a>
            <div className="mt-5 flex flex-col items-start gap-x-8 gap-y-1 sm:flex-row sm:flex-wrap">
              {[
                { who: "Subhash", phone: FOUNDER_PHONES.subhash },
                { who: "Rishit", phone: FOUNDER_PHONES.rishit },
              ].map(({ who, phone }) => (
                <a
                  key={who}
                  href={phone.href}
                  className="inline-flex min-h-11 items-center gap-2 text-[17px] font-semibold underline decoration-white/60 decoration-2 underline-offset-[6px] hover:decoration-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sm:whitespace-nowrap">
                    {who}, {phone.display}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactForm;

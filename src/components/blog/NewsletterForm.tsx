import { type FormEvent, useRef, useState } from "react";
import Reveal from "@/components/home/Reveal";

const NEWSLETTER_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz4Illz7CzQVuQHmrdWFHsx7Wg0rE5B4-z_Lx8hdBVfgZPhCzZYPUvdxNreqvf-SCQ/exec";

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter an email address in the form name@company.com.");
      input.current?.focus();
      return;
    }
    setError("");
    setStatus("sending");
    try {
      // The script only accepts no-cors requests, so the response cannot be read.
      // Reaching the next line means the request left the browser, nothing more.
      await fetch(NEWSLETTER_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("That did not send. Check your connection and try again.");
    }
  };

  return (
    <section className="bg-plum py-24 text-white md:py-32">
      <Reveal className="container mx-auto grid gap-10 px-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-6">
          <h2 className="max-w-[14ch] text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Hear from us when there is something to read.
          </h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[#E9D5E1]">
            We will email you when we publish something new.
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          {status !== "sent" && (
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="newsletter-email" className="text-[17px] font-semibold">
                Work email
              </label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  ref={input}
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="h-14 w-full min-w-0 rounded-md sm:flex-1 bg-white px-5 text-[17px] text-ink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-saffron"
                />
                <button
                  type="submit"
                  aria-disabled={status === "sending"}
                  className="h-14 shrink-0 rounded-md bg-saffron px-7 text-[17px] font-semibold text-ink transition-colors hover:bg-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {status === "sending" ? "Sending" : "Sign up"}
                </button>
              </div>
            </form>
          )}
          {error && (
            <p id="newsletter-error" role="alert" className="mt-4 text-[17px] font-medium text-saffron">
              {error}
            </p>
          )}
          <p role="status" className="text-xl font-semibold leading-snug">
            {status === "sent" && "Thank you. Your request has been sent."}
          </p>
        </div>
      </Reveal>
    </section>
  );
};

export default NewsletterForm;

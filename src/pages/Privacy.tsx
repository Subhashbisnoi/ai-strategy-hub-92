import { CONTACT_EMAIL } from "@/data/contact";

const sections = [
  {
    title: "What you send us",
    text: "The contact form sends us your name, email address and message, plus your company, phone number and chosen service if you fill them in. The newsletter form sends us your email address.",
  },
  {
    title: "What we use it for",
    text: "We use contact details to answer your enquiry, and newsletter addresses to tell you when we publish something. We do not sell this information.",
  },
  {
    title: "Where it goes",
    text: "Both forms are processed through Google Apps Script. This website is hosted on Vercel, which handles technical data such as your IP address in order to deliver the pages.",
  },
  {
    title: "Tracking",
    text: "The public pages of this site carry no advertising or analytics trackers. The separate demo portal uses Google sign-in and keeps your session details in your browser.",
  },
];

const Privacy = () => (
  <main id="main" className="container mx-auto px-6 pb-24 pt-32 md:pb-36 md:pt-40">
    <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">Privacy</h1>
    <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
      What this website collects, and what happens to it.
    </p>
    <div className="mt-12 max-w-[68ch]">
      {sections.map((section) => (
        <section key={section.title} className="border-t border-ink/20 py-8">
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">{section.title}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{section.text}</p>
        </section>
      ))}
      <section className="border-t border-ink/20 py-8">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">See it, correct it or delete it</h2>
        <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">
          Email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-ink underline decoration-ember decoration-2 underline-offset-4 hover:text-ember"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          to ask what we hold about you, to correct it or to have it deleted.
        </p>
      </section>
    </div>
  </main>
);

export default Privacy;

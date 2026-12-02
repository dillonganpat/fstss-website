import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the FSTSS.",
};

export default function Contact() {
  const c = site.contact;
  return (
    <>
      <PageHeading title="Get in touch" intro="Questions, suggestions, or anything the Society should know about? Reach out directly." />
      <div className="grid gap-8 md:grid-cols-2">
        <section className="rounded-xl border border-line bg-card p-7" aria-labelledby="rep-heading">
          <h2 id="rep-heading" className="text-2xl font-bold">
            {c.name}
          </h2>
          <p className="font-semibold text-gold-dark">{c.role}</p>
          <dl className="mt-6 space-y-4">
            <div>
              <dt className="text-sm font-semibold text-mute">Email</dt>
              <dd>
                <a className="font-semibold underline decoration-gold decoration-[3px] underline-offset-4" href={`mailto:${c.email}`}>
                  {c.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-mute">Phone</dt>
              <dd>
                <a className="font-semibold underline decoration-gold decoration-[3px] underline-offset-4" href={c.phoneHref}>
                  {c.phone}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="social-heading">
          <h2 id="social-heading" className="mb-4 text-2xl font-bold">
            Follow us
          </h2>
          <ul className="grid gap-3">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-line bg-card px-5 py-4 hover:border-ink"
                >
                  <span>
                    <strong className="block font-display text-lg">{s.label}</strong>
                    <span className="text-dim">{s.handle}</span>
                  </span>
                  <span className="font-semibold" aria-hidden="true">
                    Open
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

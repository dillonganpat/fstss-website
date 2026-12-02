import Image from "next/image";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mt-28 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/assets/logo-small.png" alt="" width={52} height={52} className="h-13 w-13 rounded-full" />
            <p className="font-display text-xl font-extrabold">{site.fullName}</p>
          </div>
          <p className="mt-4 max-w-sm text-white/75">
            The student society for everyone in the Faculty of Science and Technology at UWI St. Augustine.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-bold">Contact</h2>
          <ul className="mt-3 space-y-1 text-white/85">
            <li>
              <a className="underline decoration-gold underline-offset-4 hover:text-white" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            </li>
            <li>
              <a className="hover:text-white hover:underline" href={site.contact.phoneHref}>
                {site.contact.phone}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold">Follow us</h2>
          <ul className="mt-3 space-y-1 text-white/85">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  className="hover:text-white hover:underline"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

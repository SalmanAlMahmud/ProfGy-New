import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadCtaButton } from "@/components/modal/LeadCtaButton";
import styles from "./about.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Meet the people behind ProfGy. We help professionals build personal brands on real expertise, with strategy, content and video editing.",
  path: "/about",
});

// Ekhane nijeder tottho likho. Chobi na thakle photo: "" rakho.
const team = [
  {
    name: "Founder Name",
    role: "Founder",
    photo: "/images/profgy-founder.png",
    bio: "Leads brand strategy and works with each client on what they want to be known for.",
  },
  {
    name: "Co-founder Name",
    role: "Co-founder",
    photo: "", // chobi boshale: "/images/profgy-cofounder.png"
    bio: "Leads content production, from scripts to the final edit.",
  },
];

const principles = [
  {
    title: "Real expertise first",
    text: "Your content starts with what you know and have actually done. We help you say it clearly.",
  },
  {
    title: "Organic growth only",
    text: "We don’t run paid ads or buy media placements. Trust is built by showing up consistently.",
  },
  {
    title: "Respect for your time",
    text: "You bring the knowledge and the footage. We handle planning, scripting and editing.",
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-[1180px] px-6 pb-24 pt-32">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />

      <nav aria-label="Breadcrumbs" className="mb-10">
        <ol className="flex items-center gap-2 text-xs text-muted">
          <li>
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-white">About</li>
        </ol>
      </nav>

      <header className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
          Good work deserves to be known.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          ProfGy helps professionals turn what they know into a personal brand people can find,
          understand and trust.
        </p>
      </header>

      <section aria-labelledby="team-heading" className="mt-20">
        <h2 id="team-heading" className="text-center text-2xl font-semibold text-white sm:text-3xl">
          The people behind ProfGy
        </h2>
        <div className="mx-auto mt-10 grid max-w-[760px] gap-6 md:grid-cols-2">
          {team.map((person) => (
            <article key={person.role} className={`${styles.card} p-4 text-center`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-primary/10">
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt={`Portrait of ${person.name}, ${person.role} of ProfGy`}
                    fill
                    sizes="(min-width: 768px) 340px, 90vw"
                    className="object-cover"
                  />
                ) : (
                  <span
                    className="flex h-full items-center justify-center text-6xl font-semibold text-primary-light"
                    aria-hidden="true"
                  >
                    {person.name.charAt(0)}
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{person.name}</h3>
              <p className="mt-1 text-sm font-medium text-primary-light">{person.role}</p>
              <p className="mx-auto mt-3 max-w-[18rem] pb-3 text-sm leading-relaxed text-muted">
                {person.bio}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="why-heading" className="mx-auto mt-24 max-w-3xl text-center">
        <h2 id="why-heading" className="text-2xl font-semibold text-white sm:text-3xl">
          Why we started
        </h2>
        <p className="mt-5 leading-relaxed text-muted">
          Many skilled lawyers, doctors, engineers and consultants are too busy doing the work to
          talk about it. Meanwhile, the people who post the most get noticed first. We started ProfGy
          to close that gap without hype or borrowed personas.
        </p>
      </section>

      <section aria-labelledby="how-heading" className="mt-20">
        <h2 id="how-heading" className="text-center text-2xl font-semibold text-white sm:text-3xl">
          How we work
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((item) => (
            <div key={item.title} className={`${styles.card} p-7`}>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.card} mt-24 px-6 py-12 text-center`}>
        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
          Let’s talk about your brand.
        </h2>
        <p className="mt-3 text-sm text-muted">
          Tell us what you do and what you want to be known for.
        </p>
        <LeadCtaButton
          source="about"
          className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-btn bg-white px-6 py-3.5 text-sm font-semibold text-black shadow-glow transition-colors hover:bg-primary hover:text-white"
        >
          Book a discovery call
        </LeadCtaButton>
      </section>
    </main>
  );
}

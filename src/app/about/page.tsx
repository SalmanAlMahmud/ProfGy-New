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

type Person = { name: string; role: string; photo: string; bio: string };

// Chobi boshate photo te path likho. "" thakle naam er prothom okkhor dekhabe.
const ceo: Person = {
  name: "Tasdidul Hoque Chowdhury",
  role: "Founder & Chief Executive Officer (CEO)",
  photo: "/images/profgy-founder.png",
  bio: "Leads ProfGy’s direction and brand strategy, and works with clients on what they want to be known for.",
};

const coFounders: Person[] = [
  {
    name: "Salman Al Mahmud",
    role: "Co-Founder & Head of Operations",
    photo: "", // "/images/salman.jpg"
    bio: "Keeps projects organised and delivery on schedule.",
  },
  {
    name: "Tahsin Shikder",
    role: "Co-Founder & Head of AI & Automation",
    photo: "", // "/images/tahsin.jpg"
    bio: "Builds the tools and automated workflows behind our work.",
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

function Photo({ person, sizes }: { person: Person; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_50%_30%,rgba(116,37,224,0.35),rgba(255,255,255,0.03)_70%)]">
      {person.photo ? (
        <Image
          src={person.photo}
          alt={`${person.name}, ${person.role} of ProfGy`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <span className="flex h-full items-center justify-center text-7xl font-medium text-primary-light" aria-hidden="true">
          {person.name.charAt(0)}
        </span>
      )}
    </div>
  );
}

const heading = "text-center text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl";

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-[1180px] px-6 pb-24 pt-32">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />

      <Link href="/" className="text-sm text-muted transition-colors hover:text-white">
        ← Back
      </Link>

      <header className="mx-auto mt-8 max-w-3xl text-center">
        <h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-ink sm:text-6xl">
          Good work deserves to be{" "}
          <em className="font-[family-name:var(--font-serif)] font-normal text-primary-light">known.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          ProfGy helps professionals turn what they know into a personal brand people can find,
          understand and trust.
        </p>
      </header>

      <section aria-labelledby="team-heading" className="pt-20 md:pt-28">
        <h2 id="team-heading" className={heading}>
          The people behind ProfGy
        </h2>

        <article
          className={`${styles.card} ${styles.lead} mx-auto mt-10 grid max-w-[780px] items-center gap-7 p-4 sm:grid-cols-[280px_1fr] sm:gap-10 sm:p-5`}
        >
          <Photo person={ceo} sizes="(min-width: 640px) 280px, 90vw" />
          <div className="px-2 pb-4 text-center sm:px-0 sm:pb-0 sm:pr-6 sm:text-left">
            <h3 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-ink">{ceo.name}</h3>
            <p className="mt-3 text-sm font-semibold text-primary-light">{ceo.role}</p>
            <p className="mt-5 leading-relaxed text-muted">{ceo.bio}</p>
          </div>
        </article>

        {/* Line joining the CEO to the co-founders */}
        <div className="mx-auto h-10 w-px bg-gradient-to-b from-primary-light to-primary-light/10" aria-hidden="true" />

        <div className="mx-auto grid max-w-[780px] gap-6 sm:grid-cols-2">
          {coFounders.map((person) => (
            <article key={person.name} className={`${styles.card} p-4 text-center`}>
              <Photo person={person} sizes="(min-width: 640px) 345px, 90vw" />
              <h3 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-ink">{person.name}</h3>
              <p className="mt-2 text-sm font-semibold text-primary-light">{person.role}</p>
              <p className="mx-auto mt-3 max-w-[18rem] pb-3 text-sm leading-relaxed text-muted">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="why-heading" className="mx-auto max-w-3xl pt-20 text-center md:pt-28">
        <h2 id="why-heading" className={heading}>
          Why we started
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Many skilled lawyers, doctors, engineers and consultants are too busy doing the work to
          talk about it. Meanwhile, the people who post the most get noticed first. We started ProfGy
          to close that gap without hype or borrowed personas.
        </p>
      </section>

      <section aria-labelledby="how-heading" className="pt-20 md:pt-28">
        <h2 id="how-heading" className={heading}>
          How we work
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((item) => (
            <div key={item.title} className={`${styles.card} p-8`}>
              <h3 className="text-xl font-medium text-ink">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.card} mt-20 px-6 py-14 text-center md:mt-28`}>
        <h2 className={heading}>Let’s talk about your brand.</h2>
        <p className="mt-3 text-muted">Tell us what you do and what you want to be known for.</p>
        <LeadCtaButton
          source="about"
          className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-btn bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-primary hover:text-white"
        >
          Book a discovery call
        </LeadCtaButton>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadCtaButton } from "@/components/modal/LeadCtaButton";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Meet the people behind ProfGy. We help professionals build personal brands on real expertise, with strategy, content and video editing.",
  path: "/about",
});

// Chobi boshate photo te path likho. "" thakle naam er prothom okkhor dekhabe.
const team = [
  {
    name: "Tasdidul Hoque Chowdhury",
    role: "Founder & Chief Executive Officer (CEO)",
    photo: "/images/profgy-founder.png",
    bio: "Leads ProfGy’s direction and brand strategy.",
  },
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
    title: "We start with what you know",
    text: "Your videos come from your own work and experience. We help you say it simply.",
  },
  {
    title: "No paid ads",
    text: "We don’t run ads or buy media placements. We focus on useful content, posted consistently.",
  },
  {
    title: "We keep your part small",
    text: "You share your knowledge and record. We plan, script and edit.",
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-[1040px] px-6 pb-24 pt-32">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />

      <Link href="/" className="text-sm text-muted transition-colors hover:text-white">
        ← Back
      </Link>

      <header className="mt-8 border-b border-white/10 pb-14">
        <h1 className="max-w-[16ch] text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">
          You’re good at your work. People should know.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Many lawyers, doctors, engineers and consultants are too busy doing the work to talk about
          it. ProfGy helps with that part: strategy, scripts and editing for your personal brand.
        </p>
      </header>

      <section aria-labelledby="team-heading" className="border-b border-white/10 py-16">
        <h2 id="team-heading" className="text-3xl font-medium tracking-[-0.03em] text-ink">
          Who you’ll work with
        </h2>
        <div className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {team.map((person) => (
            <article key={person.name}>
              <div className="relative aspect-[4/5] max-w-[380px] overflow-hidden rounded-[22px] bg-white/[0.05]">
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt={`${person.name}, ${person.role} of ProfGy`}
                    fill
                    sizes="(min-width: 1024px) 310px, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                ) : (
                  <span
                    className="flex h-full items-center justify-center text-7xl font-medium text-primary-light"
                    aria-hidden="true"
                  >
                    {person.name.charAt(0)}
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-2xl font-medium text-ink">{person.name}</h3>
              <p className="mt-1 text-sm font-semibold text-primary-light">{person.role}</p>
              <p className="mt-3 max-w-[22rem] leading-relaxed text-muted">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="how-heading" className="border-b border-white/10 py-16">
        <h2 id="how-heading" className="text-3xl font-medium tracking-[-0.03em] text-ink">
          How we work
        </h2>
        <dl className="mt-8">
          {principles.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 border-t border-white/10 py-7 first:border-t-0 md:grid-cols-2 md:gap-16"
            >
              <dt className="text-xl font-medium text-ink">{item.title}</dt>
              <dd className="leading-relaxed text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pt-20 text-center">
        <h2 className="text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">
          Tell us about your work.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          We’ll talk about what you want to be known for.
        </p>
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

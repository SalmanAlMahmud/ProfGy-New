import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { workContent } from "@/content/work";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadCtaButton } from "@/components/modal/LeadCtaButton";
import { ConceptVideo } from "./ConceptVideo";

export const metadata: Metadata = buildPageMetadata({
  title: "Concept Work",
  description:
    "Watch ProfGy concept videos: talking head, real estate tips, brand promotion and legal explainers, with the thinking behind each one.",
  path: "/case-studies",
});

// Protita video-r golpo. Key holo work.ts er id.
const notes: Record<string, { problem: string; approach: string }> = {
  "lawyer-brand": {
    problem: "You explain things well in person, then freeze or sound stiff on camera.",
    approach: "One idea per video, a simple script and an edit that keeps your own way of speaking.",
  },
  "doctor-brand": {
    problem: "Buyers and sellers have the same questions again and again.",
    approach: "Answer one question at a time, briefly, with the key words on screen.",
  },
  "entrepreneur-brand": {
    problem: "People see your brand but can’t quickly tell what you offer.",
    approach: "Show it early, cut what doesn’t help and let motion and sound guide the eye.",
  },
  "legal-brand": {
    problem: "Legal language puts people off before they reach the useful part.",
    approach: "Start with the question a client would ask, then answer it in everyday words.",
  },
};

export default function CaseStudiesPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Concept work", url: "/case-studies" },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-[1040px] px-6 pb-24 pt-32">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />

      <Link href="/#work" className="text-sm text-muted transition-colors hover:text-white">
        ← Back
      </Link>

      <header className="mt-8 border-b border-white/10 pb-12">
        <h1 className="max-w-[14ch] text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">
          Four videos, and the thinking behind them.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          These are concept projects we use to show how we work. They aren’t client work, and we
          don’t claim any results for them.
        </p>
      </header>

      <div>
        {workContent.projects.map((project, index) => {
          const note = notes[project.id];
          const { title, description, deliverables } = project.overlay;

          return (
            <article
              key={project.id}
              className="grid items-center gap-8 border-b border-white/10 py-14 md:grid-cols-2 md:gap-16 md:py-20"
            >
              <div
                className={clsx("mx-auto w-full max-w-[300px]", index % 2 === 1 && "md:order-last")}
              >
                {project.youtubeId && <ConceptVideo id={project.youtubeId} title={title} />}
              </div>

              <div>
                <h2 className="text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-ink/80">{description}</p>

                {note && (
                  <dl className="mt-8 space-y-5">
                    <div>
                      <dt className="text-sm font-semibold text-primary-light">The problem</dt>
                      <dd className="mt-1 leading-relaxed text-muted">{note.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-primary-light">Our approach</dt>
                      <dd className="mt-1 leading-relaxed text-muted">{note.approach}</dd>
                    </div>
                  </dl>
                )}

                <p className="mt-8 text-sm text-ink/70">{deliverables.join("  ·  ")}</p>

                <LeadCtaButton
                  source={`case-studies:${project.id}`}
                  className="mt-6 cursor-pointer text-left text-sm font-semibold text-white underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary-light"
                >
                  Ask about a video like this
                </LeadCtaButton>
              </div>
            </article>
          );
        })}
      </div>

      <section className="pt-20 text-center">
        <h2 className="text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">
          Have something worth explaining?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Tell us what you do. We’ll talk about which kind of video fits.
        </p>
        <LeadCtaButton
          source="case-studies"
          className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-btn bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-primary hover:text-white"
        >
          Book a discovery call
        </LeadCtaButton>
      </section>
    </main>
  );
}

"use client";

import React, { useState } from "react";
import { workContent, type WorkItem } from "@/content/work";

function WorkCard({
  project,
  playing,
  onPlay,
}: {
  project: WorkItem;
  playing: boolean;
  onPlay: () => void;
}) {
  const { title, description, deliverables } = project.overlay;
  const id = project.youtubeId;

  return (
    <article className="group flex flex-col rounded-[24px] border border-primary-light/20 bg-white/[0.04] p-3 transition duration-300 hover:-translate-y-1 hover:border-primary-light/50 hover:shadow-[0_24px_60px_-30px_rgba(116,37,224,0.8)]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[16px] bg-[#0d0b12]">
        {id && playing && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        )}
        {id && !playing && (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play video: ${title}`}
            data-cursor="view"
            className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-light"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/45 backdrop-blur-md transition-colors group-hover:bg-primary">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-white" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {deliverables.map((item) => (
            <li key={item} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-ink/75">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function WorkGrid() {
  // Only one video plays at a time.
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {workContent.projects.map((project) => (
        <div key={project.id} className="mx-auto flex w-full max-w-[320px] sm:max-w-none [&>*]:w-full">
          <WorkCard
            project={project}
            playing={playingId === project.id}
            onPlay={() => setPlayingId(project.id)}
          />
        </div>
      ))}
    </div>
  );
}

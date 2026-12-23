"use client";

import React, { type ReactNode } from "react";
import { useModal } from "./ModalProvider";

interface LeadCtaButtonProps {
  source: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function LeadCtaButton({ source, className, children, ariaLabel }: LeadCtaButtonProps) {
  const { openModal } = useModal();

  return (
    <button
      type="button"
      data-cursor="cta"
      aria-label={ariaLabel}
      onClick={(e) => openModal(source, e.currentTarget.getBoundingClientRect())}
      className={className}
    >
      {children}
    </button>
  );
}

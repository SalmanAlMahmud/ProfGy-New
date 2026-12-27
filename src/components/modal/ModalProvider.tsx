"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { markModalManualOpened, markModalDismissed } from "@/lib/modalTrigger";
import { getLenis } from "@/lib/motion";

export interface OriginPoint {
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export interface ModalContextType {
  isOpen: boolean;
  source: string;
  originRect: OriginPoint | null;
  open: (source?: string, originRect?: DOMRect | OriginPoint | null) => void;
  close: () => void;
  openModal: (source?: string, originRect?: DOMRect | OriginPoint | null) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("direct");
  const [originRect, setOriginRect] = useState<OriginPoint | null>(null);

  // The form opens only when a button calls this. There is no automatic popup.
  const open = useCallback((newSource = "direct", rect?: DOMRect | OriginPoint | null) => {
    setSource(newSource);
    setOriginRect(rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null);
    markModalManualOpened();
    setIsOpen(true);
    getLenis()?.stop();
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    getLenis()?.start();
    markModalDismissed();
  }, []);

  return (
    <ModalContext.Provider
      value={{ isOpen, source, originRect, open, close, openModal: open, closeModal: close }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}

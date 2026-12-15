"use client";

import { useSyncExternalStore } from "react";
import { ExternalLink, X } from "lucide-react";

const STORAGE_KEY = "sasinan-proposal-banner-dismissed";
const CHANGE_EVENT = "sasinan-proposal-banner-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export function ProposalBanner() {
  const dismissed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors; still hide the banner for this page view.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  if (dismissed) return null;

  return (
    <div
      role="note"
      aria-label="Concept redesign proposal notice"
      className="relative z-50 bg-gold text-mahogany-dark"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 sm:px-8 text-[11px] sm:text-xs leading-snug text-center">
        <span>
          <strong className="font-semibold">Concept Redesign Proposal</strong> —
          Unofficial preview prepared for Sasinan Thai Massage &amp; Spa
          (Sherwood, Brisbane){" "}
          <a
            href="https://www.sasinanthaispa.com.au/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 hover:text-mahogany"
          >
            View current site
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        </span>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss concept proposal banner"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 hover:bg-mahogany-dark/10 transition-colors sm:right-4"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

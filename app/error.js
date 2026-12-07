"use client";

import { useEffect } from "react";
import Link from "next/link";

const CHUNK_RELOAD_KEY = "triplaw_chunk_reload_attempted";

function isChunkLoadError(error) {
  const message = String(error?.message || "");
  return (
    error?.name === "ChunkLoadError" ||
    message.includes("ChunkLoadError") ||
    message.includes("Loading chunk") ||
    message.includes("Failed to fetch dynamically imported module")
  );
}

export default function Error({ error, reset }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isChunkLoadError(error)) {
      try {
        const lastAttempt = window.sessionStorage.getItem(CHUNK_RELOAD_KEY);
        const now = Date.now();
        if (!lastAttempt || now - Number(lastAttempt) > 15000) {
          window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(now));
          window.location.reload();
          return;
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
  }, [error]);

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 py-24 text-center">
      <div className="max-w-xl rounded-2xl border border-slate-200 bg-[#F8FAFC] px-6 py-10 shadow-sm sm:px-10">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-red-700">
          Trip Law, P.A.
        </p>
        <h1 className="mb-3 text-2xl font-bold text-[#1A2B4A] sm:text-3xl">
          We couldn&apos;t load this page right now
        </h1>
        <p className="mb-6 text-base leading-relaxed text-slate-600">
          A temporary loading issue occurred. Please refresh the page or return
          to our home page.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full rounded-md bg-[#1A2B4A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#162030] sm:w-auto"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="w-full rounded-md border border-[#1A2B4A] bg-white px-6 py-2.5 text-sm font-semibold text-[#1A2B4A] transition-colors hover:bg-slate-100 sm:w-auto"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useEffect } from "react";

const GLOBAL_CHUNK_RELOAD_KEY = "triplaw_global_chunk_reload_attempted";

function isChunkLoadError(error) {
  const message = String(error?.message || "");
  return (
    error?.name === "ChunkLoadError" ||
    message.includes("ChunkLoadError") ||
    message.includes("Loading chunk") ||
    message.includes("Failed to fetch dynamically imported module")
  );
}

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isChunkLoadError(error)) {
      try {
        const lastAttempt = window.sessionStorage.getItem(
          GLOBAL_CHUNK_RELOAD_KEY
        );
        const now = Date.now();
        if (!lastAttempt || now - Number(lastAttempt) > 15000) {
          window.sessionStorage.setItem(GLOBAL_CHUNK_RELOAD_KEY, String(now));
          window.location.reload();
          return;
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Trip Law, P.A.</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="flex min-h-screen items-center justify-center bg-white px-4 text-center font-sans text-slate-900">
        <div className="max-w-lg rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 shadow-sm">
          <h1 className="mb-3 text-2xl font-bold text-[#1A2B4A]">
            Temporary Page Load Issue
          </h1>
          <p className="mb-6 text-base leading-relaxed text-slate-600">
            Please reload the page to load the latest version of Trip Law.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-md bg-[#1A2B4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162030]"
            >
              Reload Page
            </button>
            <a
              href="/"
              className="rounded-md border border-[#1A2B4A] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A2B4A] hover:bg-slate-100"
            >
              Go to Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}

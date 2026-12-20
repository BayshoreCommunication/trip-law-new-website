"use client";

import React, { useEffect, useRef, useState } from "react";

const YoutubeFacade = ({ videoId, title }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`
  );
  const iframeRef = useRef(null);

  useEffect(() => {
    if (isLoaded && iframeRef.current) {
      iframeRef.current.focus();
    }
  }, [isLoaded]);

  if (isLoaded) {
    return (
      <div className="video-container rounded-sm shadow-md">
        <iframe
          ref={iframeRef}
          tabIndex={0}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title}
          className="w-full h-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsLoaded(true)}
      aria-label={`Play video: ${title}`}
      className="video-container group relative block w-full cursor-pointer overflow-hidden rounded-sm bg-black shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
    >
      <img
        src={thumbSrc}
        onError={() =>
          setThumbSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)
        }
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        width={640}
        height={480}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/30" />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 flex h-16 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-red-600/95 shadow-lg transition-transform duration-200 group-hover:scale-110 group-hover:bg-red-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="white"
          className="ml-1 h-8 w-8"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
};

export default YoutubeFacade;

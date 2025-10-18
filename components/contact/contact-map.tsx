"use client";

import { useEffect, useRef, useState } from "react";

export function ContactMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldRenderMap, setShouldRenderMap] = useState(false);
  const [hadError, setHadError] = useState(false);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) {
      setShouldRenderMap(true);
      return;
    }

    if (typeof window === "undefined") {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setShouldRenderMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRenderMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleManualLoad = () => {
    setHadError(false);
    setShouldRenderMap(true);
  };

  return (
    <div className="contact-map" ref={containerRef}>
      {shouldRenderMap && !hadError ? (
        <iframe
          title="Aurora Studio location on a map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4055%2C37.7862%2C-122.3918%2C37.7983&layer=mapnik&marker=37.7924%2C-122.3980"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          onError={() => setHadError(true)}
        />
      ) : (
        <div className="contact-map__placeholder" role="status" aria-live="polite">
          <p>We load the map on demand to keep the page fast.</p>
          <button type="button" className="contact-map__trigger" onClick={handleManualLoad}>
            {shouldRenderMap ? "Retry map" : "Load map"}
          </button>
        </div>
      )}
      {hadError ? (
        <p className="contact-map__error" role="alert">
          We couldn’t load the interactive map right now. Our address is 1 Market St, San Francisco, CA 94105.
        </p>
      ) : null}
    </div>
  );
}

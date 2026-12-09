"use client";

import { useEffect } from "react";

export default function PageTransition() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const gradientCurtain = document.querySelector<HTMLElement>(".page-transition-gradient");
    const inkCurtain = document.querySelector<HTMLElement>(".page-transition-ink");
    if (!gradientCurtain || !inkCurtain) return;
    const gradient = gradientCurtain;
    const ink = inkCurtain;

    let busy = false;
    let releaseTimer: number | undefined;
    let scrollTimer: number | undefined;

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href^='#']") : null;
      if (!target || target.target === "_blank" || target.hasAttribute("download")) return;

      const href = target.getAttribute("href");
      if (!href || href === "#") return;

      const id = decodeURIComponent(href.slice(1));
      const destination = document.getElementById(id);
      if (!destination || busy) return;

      event.preventDefault();
      busy = true;
      gradient.classList.remove("is-running");
      ink.classList.remove("is-running");
      void gradient.offsetWidth;
      gradient.classList.add("is-running");
      ink.classList.add("is-running");

      window.clearTimeout(scrollTimer);
      window.clearTimeout(releaseTimer);

      scrollTimer = window.setTimeout(() => {
        destination.scrollIntoView({ behavior: "auto", block: "start" });
        window.history.pushState(null, "", href);
      }, 520);

      releaseTimer = window.setTimeout(() => {
        gradient.classList.remove("is-running");
        ink.classList.remove("is-running");
        busy = false;
      }, 1450);
    }

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
      window.clearTimeout(scrollTimer);
      window.clearTimeout(releaseTimer);
    };
  }, []);

  return (
    <>
      <div className="page-transition-ink" aria-hidden="true" />
      <div className="page-transition-gradient" aria-hidden="true" />
    </>
  );
}

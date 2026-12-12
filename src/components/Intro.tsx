"use client";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import mapHtml from "@/data/mapIntroHtml";
import { introPlayed, markIntroDone, markIntroStarted } from "@/lib/intro";

export default function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (introPlayed()) { setGone(true); markIntroDone(); return; }
    markIntroStarted();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setGone(true); markIntroDone(); return; }
    document.body.style.overflow = "hidden";
    const reveal = setTimeout(markIntroDone, 7000);
    const end = setTimeout(finish, 8000);
    return () => { clearTimeout(reveal); clearTimeout(end); document.body.style.overflow = ""; };
  }, []);

  function finish() {
    document.body.style.overflow = "";
    markIntroDone();
    setGone(true);
  }

  if (gone) return null;
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: mapHtml }} />
      <button className="skip" type="button" onClick={finish}>Skip</button>
      <div className="intro" aria-hidden="true">
        <LogoMark />
        <div className="nm">
          {"Urban\u00A0Sync".split("").map((c, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>
          ))}
        </div>
        <div className="ln" />
        <p className="tg">Creative digital studio</p>
      </div>
    </>
  );
}
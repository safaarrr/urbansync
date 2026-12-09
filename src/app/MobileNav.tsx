"use client";

import { useEffect, useState } from "react";

const items = [
  ["Studio", "#studio"],
  ["Services", "#services"],
  ["Explorations", "#explorations"],
  ["Contact", "#contact"],
  ["Start a project ↗", "#contact"],
  ["Instagram ↗", "https://www.instagram.com/urban.sync_"],
  ["WhatsApp ↗", "https://wa.me/918075641889"]
] as const;

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("mobile-menu-button")?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="mobile-nav">
      <button
        id="mobile-menu-button"
        className="mobile-menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-navigation-panel"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="menu-line" aria-hidden="true" />
        <span className="menu-line" aria-hidden="true" />
      </button>
      <nav
        id="mobile-navigation-panel"
        className="mobile-menu-panel"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {items.map(([label, href], index) => (
          <a
            href={href}
            key={`${href}-${index}`}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const services = [
  {
    number: "01",
    title: "Website development",
    short: "Distinctive websites that make a memorable first impression.",
    description: "Thoughtful, responsive websites that give your business a clear digital home and make it easy for customers to take the next step.",
    details: ["Business and company websites", "Portfolio websites", "Landing pages", "Responsive, modern design"],
    icon: "website"
  },
  {
    number: "02",
    title: "Web application development",
    short: "Purpose-built tools for the way your business works.",
    description: "Custom web applications and dashboards shaped around your workflows, users and day-to-day business needs.",
    details: ["Custom web applications", "Admin dashboards", "User-focused interfaces", "Practical workflow experiences"],
    icon: "application"
  },
  {
    number: "03",
    title: "Branding & design",
    short: "A recognisable identity with character and consistency.",
    description: "A cohesive visual language that helps your business look considered, distinct and recognisable wherever people meet your brand.",
    details: ["Logo design", "Graphic design", "Brand identity systems", "Visual direction"],
    icon: "branding"
  },
  {
    number: "04",
    title: "Video production & editing",
    short: "Visual stories shaped for the way people watch.",
    description: "Clear, engaging video content with a strong sense of rhythm, from the first cut through to the finished edit.",
    details: ["Video editing", "Promotional videos", "Social reels", "Short-form content"],
    icon: "video"
  },
  {
    number: "05",
    title: "Digital marketing",
    short: "Consistent creative communication for your audience.",
    description: "Social-first creative and digital promotion that helps your business communicate clearly and stay connected with its audience.",
    details: ["Social media marketing", "Digital promotion", "Campaign creative", "Content direction"],
    icon: "marketing"
  }
] as const;

const whatsappNumber = "918075641889";

function ServiceIcon({ type }: { type: (typeof services)[number]["icon"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
      {type === "website" && <><rect x="4.5" y="5" width="23" height="16" rx="2" /><path d="M12 27h8M16 21v6M8 10h16" /></>}
      {type === "application" && <><path d="m11 8-7 8 7 8M21 8l7 8-7 8M18.5 5l-5 22" /></>}
      {type === "branding" && <><path d="m7 22 2.2-6.5L22 2.8a3 3 0 0 1 4.2 4.2L13.4 19.8 7 22Z" /><path d="m18.5 6.3 4.2 4.2M7 22l-2 5 5-2" /></>}
      {type === "video" && <><rect x="3.5" y="7" width="18" height="18" rx="3" /><path d="m21.5 13 7-4v14l-7-4M10 12l6 4-6 4v-8Z" /></>}
      {type === "marketing" && <><path d="M4 13h5l15-6v18L9 19H4zM9 19l2.5 8h5L13 20M24 12l4-3M24 19l4 3" /></>}
    </svg>
  );
}

function ServicePreview({ type }: { type: (typeof services)[number]["icon"] }) {
  return (
    <div className={`service-preview service-preview-${type}`} aria-hidden="true">
      {type === "website" && (
        <div className="preview-browser">
          <div className="preview-browser-bar"><i /><i /><i /><span>YOUR BRAND ONLINE</span></div>
          <div className="preview-browser-body">
            <div className="preview-browser-lines"><b /><i /><i /></div>
            <div className="preview-browser-art"><span /></div>
          </div>
          <div className="preview-browser-footer"><i /><i /><i /></div>
        </div>
      )}
      {type === "application" && (
        <div className="preview-dashboard">
          <div className="preview-dash-sidebar"><i /><i /><i /><i /></div>
          <div className="preview-dash-main">
            <div className="preview-dash-heading"><b /><i /></div>
            <div className="preview-dash-stats"><i /><i /><i /></div>
            <div className="preview-dash-chart">
              <span /><span /><span /><span /><span /><span /><span />
            </div>
          </div>
        </div>
      )}
      {type === "branding" && (
        <div className="preview-brand-deck">
          <div className="preview-brand-card preview-brand-card-back">BRAND<br />STORY</div>
          <div className="preview-brand-card preview-brand-card-mid">COLOUR<br /><span>FORM</span></div>
          <div className="preview-brand-card preview-brand-card-front"><i /><b>YOUR<br />IDENTITY</b></div>
        </div>
      )}
      {type === "video" && (
        <div className="preview-video-frame">
          <i className="preview-video-corner preview-video-corner-one" />
          <i className="preview-video-corner preview-video-corner-two" />
          <i className="preview-video-corner preview-video-corner-three" />
          <i className="preview-video-corner preview-video-corner-four" />
          <span className="preview-video-rec">REC</span>
          <span className="preview-video-sun" />
          <span className="preview-video-focus" />
          <span className="preview-video-caption">FRAME THE MOMENT</span>
        </div>
      )}
      {type === "marketing" && (
        <div className="preview-marketing-board">
          <div className="preview-marketing-message preview-marketing-message-one">A fresh idea is on its way.</div>
          <div className="preview-marketing-message preview-marketing-message-two">Let's grow your reach.</div>
          <div className="preview-marketing-message preview-marketing-message-three"><i /><i /><i /></div>
          <div className="preview-marketing-bars"><i /><i /><i /><i /><i /></div>
        </div>
      )}
    </div>
  );
}

function createWhatsAppUrl(service: string) {
  const message = [
    "Hi Urban Sync, I'd like to enquire about your services.",
    "",
    "Service: " + service,
    "",
    "I'd love to discuss the next steps."
  ].join("\n");
  return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
}

export default function ServicesGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  function closeModal() {
    if (activeIndex === null || closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setActiveIndex(null);
      setClosing(false);
    }, 220);
  }

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeModal();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closing]);

  const activeService = activeIndex === null ? null : services[activeIndex];

  return (
    <>
      <div className="service-cards">
        {services.map((service, index) => (
          <button
            type="button"
            className="service-card"
            key={service.number}
            data-reveal
            style={{ "--reveal-delay": index * 90 + "ms" } as CSSProperties}
            onClick={() => setActiveIndex(index)}
            aria-haspopup="dialog"
            aria-expanded={activeIndex === index}
          >
            <span className="service-card-topline">
              <span className="service-card-icon"><ServiceIcon type={service.icon} /></span>
              <span className="service-card-number">{service.number}</span>
            </span>
            <span className="service-card-title">{service.title}</span>
            <span className="service-card-description">{service.short}</span>
            <span className="service-card-action" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {activeService && (
        <div
          className={"service-modal" + (closing ? " is-closing" : "")}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <section
            className="service-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            aria-describedby="service-modal-description"
          >
            <button
              className="service-modal-close"
              type="button"
              ref={closeButtonRef}
              onClick={closeModal}
              aria-label="Close service details"
            >
              ×
            </button>
            <span className="service-modal-kicker">SERVICE {activeService.number} / URBAN SYNC</span>
            <ServicePreview type={activeService.icon} />
            <span className="service-modal-icon"><ServiceIcon type={activeService.icon} /></span>
            <h3 id="service-modal-title">{activeService.title}</h3>
            <p id="service-modal-description">{activeService.description}</p>
            <ul>
              {activeService.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            <div className="service-modal-actions">
              <a
                className="button button-dark"
                href={createWhatsAppUrl(activeService.title)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquiry Now on WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <button className="service-modal-text-button" type="button" onClick={closeModal}>Close details</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

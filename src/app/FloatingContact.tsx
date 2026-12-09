const instagramUrl = "https://www.instagram.com/urban.sync_/";
const whatsappUrl = "https://wa.me/918075641889?text=Hi%20Urban%20Sync%2C%20I%27d%20like%20to%20discuss%20a%20project.";

export default function FloatingContact() {
  return (
    <div className="floating-contact" aria-label="Social contact links">
      <a
        className="floating-contact-link floating-instagram"
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Urban Sync on Instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" />
          <circle cx="12" cy="12" r="4.1" />
          <circle className="instagram-dot" cx="17.7" cy="6.6" r="1.1" />
        </svg>
      </a>
      <a
        className="floating-contact-link floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Urban Sync on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.2 3.8A11.4 11.4 0 0 0 2.3 17.5L1 22.8l5.4-1.4A11.4 11.4 0 0 0 20.2 3.8ZM12 20.2c-1.7 0-3.4-.5-4.8-1.4l-.4-.2-3.2.8.9-3.1-.3-.5A8.9 8.9 0 1 1 12 20.2Zm4.9-6.7c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-1-2.1-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.5Z" />
        </svg>
      </a>
    </div>
  );
}

import { ArrowRight, ArrowUpRight, Zap } from "lucide-react";
import { business, services } from "../data/business";
import { pageLinks } from "../data/navigation";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand-column">
          <a className="brand footer-brand" href="index.html">
            <span className="brand-mark"><Zap size={21} fill="currentColor" /></span>
            <span className="brand-name">Francis Electrical<span>&amp; Electronics</span></span>
          </a>
          <p>
            Electrical and electronics services for domestic, commercial and
            industrial applications.
          </p>
          <a className="footer-contact-link" href="contact.html">
            Discuss your project <ArrowRight size={15} />
          </a>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          {pageLinks.map(({ id, label, href }) => <a key={id} href={href}>{label}</a>)}
        </div>
        <div className="footer-column footer-service-column">
          <h2>Our services</h2>
          {services.map(({ title }) => <a key={title} href="services.html">{title}</a>)}
        </div>
        <div className="footer-column footer-contact-column">
          <h2>Contact</h2>
          {business.phoneNumbers.map((phone) => <a key={phone} href={`tel:${phone}`}>{phone}</a>)}
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <a
            className="footer-whatsapp"
            href={`https://wa.me/${business.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="page-width footer-bottom-inner">
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          <a href="index.html" aria-label="Back to home">Back to home ↑</a>
        </div>
      </div>
    </footer>
  );
}

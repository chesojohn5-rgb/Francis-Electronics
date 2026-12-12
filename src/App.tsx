import { ArrowDown, ArrowRight, ArrowUpRight, Zap } from "lucide-react";
import { useState } from "react";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ServiceCard } from "./components/ServiceCard";
import { business, services, serviceValues } from "./data/business";
import { pageLinks } from "./data/navigation";

const aboutImage = new URL("../One.jpg.jpg", import.meta.url).href;

const whatsappLink = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent("Hello, I would like to enquire about your electrical services.")}`;

function App() {
  const [imageFailed, setImageFailed] = useState(false);
  const currentPage = pageLinks.find(({ id }) => id === document.body.dataset.page)?.id ?? "home";
  const isHome = currentPage === "home";
  const showAbout = isHome || currentPage === "about";
  const showServices = isHome || currentPage === "services";
  const showApproach = isHome || currentPage === "services";
  const showContact = isHome || currentPage === "contact";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header currentPage={currentPage} />
      <main id="main">
        {isHome && (
        <section className="hero" id="home" aria-labelledby="hero-title">
          {!imageFailed && (
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85"
              alt=""
              loading="eager"
              onError={() => setImageFailed(true)}
            />
          )}
          <div className="hero-overlay" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                Electrical &amp; electronics services
              </p>
              <h1 id="hero-title">
                Powering your world with <span>reliable</span> electrical solutions.
              </h1>
              <p className="hero-description">
                Professional electrical installation, maintenance, motor control,
                repairs and consultancy for domestic, commercial and industrial
                applications.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="services.html">
                  Explore our services <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a className="button button-outline-light" href="contact.html">
                  Contact us
                </a>
              </div>
              <a className="hero-scroll" href="about.html">
                <span className="scroll-icon"><ArrowDown size={15} /></span>
                Discover more
              </a>
            </div>
            <div className="hero-caption">
              <span className="caption-mark"><Zap size={16} fill="currentColor" /></span>
              <span>Electrical solutions, thoughtfully delivered.</span>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">01 / 04</div>
        </section>
        )}

        {showAbout && (
        <section className="intro-section section-space" id="about">
          <div className="page-width intro-grid">
            <div className="intro-visual">
              <div className="intro-image-wrap">
                <img
                  src={aboutImage}
                  alt="Electrical services poster featuring a professional beside a control panel"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>
              <div className="visual-accent" aria-hidden="true" />
              <span className="visual-label">01 — WHO WE ARE</span>
            </div>
            <div className="intro-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> About us</p>
              <h2>About Francis Electrical <span>&amp; Electronics</span></h2>
              <p className="intro-lead">
                Practical electrical and electronics services, shaped around the
                needs of your home, business or industrial operation.
              </p>
              <p className="body-copy">
                Francis Electrical &amp; Electronics provides a broad range of
                electrical services, from installations and maintenance to motor
                control, repairs, upgrades and technical consultancy. Get in touch
                to discuss the requirements of your project.
              </p>
              <div className="intro-capabilities">
                <div><span className="capability-dot" /> Installation &amp; maintenance</div>
                <div><span className="capability-dot" /> Motor control &amp; repairs</div>
                <div><span className="capability-dot" /> Upgrades &amp; consultancy</div>
              </div>
              <a className="text-link" href="services.html">
                Discover our capabilities <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
        )}

        {showServices && (
        <section className="services-section section-space" id="services">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> What we do</p>
                <h2>Our Electrical <span>Services</span></h2>
              </div>
              <p className="section-intro">
                From a single repair to a full installation, explore the electrical
                services available for your project.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index + 1} />
              ))}
            </div>
            <div className="services-cta">
              <p>Have a specific electrical requirement?</p>
              <a className="button button-dark" href="contact.html">
                Talk to us about it <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
        )}

        {showApproach && (
        <section className="partner-section" id="approach">
          <div className="partner-image" role="img" aria-label="Electrical professional wearing high-visibility workwear" />
          <div className="partner-content">
            <div className="partner-inner">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Our approach</p>
              <h2>Your Electrical<br /><span>Solutions Partner</span></h2>
              <p className="partner-lead">
                Clear, practical support across the electrical work your project needs.
              </p>
              <div className="values-list">
                {serviceValues.map(({ title, description, icon: Icon }, index) => (
                  <div className="value-item" key={title}>
                    <span className="value-number">0{index + 1}</span>
                    <span className="value-icon"><Icon size={19} strokeWidth={1.7} /></span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        )}

        {showContact && (
        <section className="contact-section section-space" id="contact">
          <div className="page-width">
            <div className="section-heading contact-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> Get in touch</p>
                <h2>Let&apos;s discuss your <span>electrical project</span></h2>
              </div>
              <p className="section-intro">
                Tell us a little about what you need. We&apos;ll help you take the
                next step.
              </p>
            </div>
            <div className="contact-grid">
              <aside className="contact-details">
                <div className="contact-details-top">
                  <span className="contact-bolt"><Zap size={20} fill="currentColor" /></span>
                  <h3>Contact details</h3>
                  <p>Choose the way that works best for you.</p>
                </div>
                <div className="contact-items">
                  <div className="contact-item">
                    <span className="contact-item-icon"><span className="phone-glyph">↗</span></span>
                    <div>
                      <span className="contact-label">Call us</span>
                      {business.phoneNumbers.map((phone) => (
                        <a className="contact-value" key={phone} href={`tel:${phone}`}>
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="contact-item">
                    <span className="contact-item-icon">@</span>
                    <div>
                      <span className="contact-label">Email</span>
                      <a className="contact-value" href={`mailto:${business.email}`}>
                        {business.email}
                      </a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <span className="contact-item-icon whatsapp-glyph">◉</span>
                    <div>
                      <span className="contact-label">WhatsApp</span>
                      <a className="contact-value" href={whatsappLink} target="_blank" rel="noreferrer">
                        Start a conversation <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="contact-side-note">
                  <span className="note-dash" />
                  <p>For a detailed enquiry, send us a message using the form.</p>
                </div>
              </aside>
              <div className="form-panel">
                <div className="form-heading">
                  <div>
                    <span className="form-kicker">PROJECT ENQUIRY</span>
                    <h3>How can we help?</h3>
                  </div>
                  <span className="form-step">01 <i /> 02</span>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
        )}

        {currentPage !== "contact" && (
        <section className="closing-cta" aria-label="Contact Francis Electrical and Electronics">
          <div className="closing-inner page-width">
            <div>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Let&apos;s get started</p>
              <h2>Ready to power your next project?</h2>
            </div>
            <a className="button button-accent" href="contact.html">
              Get in touch <ArrowRight size={17} />
            </a>
          </div>
        </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;

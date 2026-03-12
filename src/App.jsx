import React, { useState, useEffect, useRef } from 'react';
import { useContent } from './useContent';
import EditPanel from './EditPanel';

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || '1234';

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function App() {
  const { content, setContent, saveContent, loading } = useContent();
  const [editMode, setEditMode] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinValue, setPinValue] = useState('');
  const [pinError, setPinError] = useState(false);
  const pinRef = useRef('');

  useEffect(() => {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('editMode') === '1') {
      setEditMode(true);
    }
  }, []);

  const openEdit = () => setShowPinModal(true);
  const closePinModal = () => {
    setShowPinModal(false);
    setPinValue('');
    setPinError(false);
  };
  const submitPin = () => {
    if (pinValue === ADMIN_PIN) {
      pinRef.current = pinValue;
      setEditMode(true);
      try { sessionStorage.setItem('editMode', '1'); } catch (_) {}
      closePinModal();
    } else {
      setPinError(true);
    }
  };
  const exitEditMode = () => {
    setEditMode(false);
    pinRef.current = '';
    try { sessionStorage.removeItem('editMode'); } catch (_) {}
  };

  const handleSave = async (form) => {
    await saveContent(pinRef.current, form);
  };

  const c = content;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cozy-light text-charcoal">
        <p className="text-sm text-charcoal/70">Loading…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cozy-light text-charcoal">
      {/* Discreet edit entry */}
      {!editMode && (
        <button
          type="button"
          onClick={openEdit}
          className="fixed bottom-4 right-4 z-30 rounded-full bg-charcoal/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-charcoal/60 hover:bg-charcoal/20 hover:text-charcoal"
          aria-label="Edit site"
        >
          Edit
        </button>
      )}

      {/* PIN modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-charcoal/40 p-4" onClick={closePinModal}>
          <div className="w-full max-w-xs rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <p className="mb-3 text-sm text-charcoal/80">Enter PIN</p>
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={pinValue}
              onChange={(e) => { setPinValue(e.target.value); setPinError(false); }}
              onKeyDown={(e) => e.key === 'Enter' && submitPin()}
              placeholder="••••"
              className="mb-3 w-full rounded-lg border border-charcoal/20 px-3 py-2 text-sm focus:border-charcoal/40 focus:outline-none"
            />
            {pinError && <p className="mb-3 text-xs text-red-600">Wrong PIN</p>}
            <div className="flex gap-2">
              <button type="button" onClick={submitPin} className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-white hover:bg-black">OK</button>
              <button type="button" onClick={closePinModal} className="rounded-full border border-charcoal/20 px-4 py-2 text-xs font-medium text-charcoal/70 hover:bg-charcoal/5">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit panel */}
      {editMode && (
        <>
          <div className="fixed inset-0 z-40 bg-charcoal/20" onClick={exitEditMode} aria-hidden />
          <EditPanel content={content} onSave={handleSave} onClose={exitEditMode} />
        </>
      )}

      {/* Navigation */}
      <header className="nav-shell">
        <div className="nav-inner">
          <button
            className="nav-brand"
            type="button"
            onClick={() => scrollToSection('top')}
          >
            <span className="brand-text">{c.nav.brandText}</span>
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {c.nav.links.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                className="nav-link"
                onClick={() => scrollToSection(link.sectionId)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="btn-primary nav-cta"
            onClick={() => scrollToSection('contact')}
          >
            {c.nav.cta}
          </button>
        </div>
      </header>

      {/* Hero */}
      <main id="top">
        <section className="hero-shell">
          <div className="hero-accent-orb" aria-hidden="true" />
          <div className="hero-grid">
            <div>
              <p className="hero-subheading">{c.hero.subheading}</p>

              <h1 className="hero-heading">
                {c.hero.firstName}
                <span className="block">{c.hero.lastName}</span>
              </h1>

              <p className="hero-copy">{c.hero.copy}</p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => scrollToSection('contact')}
                >
                  {c.hero.ctaPrimary}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => scrollToSection('services')}
                >
                  {c.hero.ctaSecondary}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="about-grid">
          <div>
            <div className="portrait-shell">
              <div className="portrait-frame" />
              <img
                src="/assets/dana-profile-image.png"
                alt={`${c.hero.firstName} ${c.hero.lastName}, stylist at Dane and Hair`}
                className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] rounded-3xl object-cover"
                loading="lazy"
              />
              <div className="portrait-shadow" />
            </div>
          </div>

          <div className="about-copy-shell">
            <h2 className="about-heading">{c.about.heading}</h2>

            <div className="about-text">
              <p>{c.about.paragraph}</p>
            </div>

            <div className="about-highlights">
              {c.about.highlights.map((text) => (
                <span key={text} className="highlight-pill">
                  <span className="highlight-icon" />
                  <span className="highlight-text">{text}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* Services */}
        <section id="services" className="services-shell">
          <header className="services-header">
            <h2 className="section-title">{c.services.sectionTitle}</h2>
          </header>

          <div className="services-grid">
            {Object.entries(c.services.categories).map(([category, items]) => (
              <article key={category} className="card">
                <h3 className="service-category-title">{category}</h3>
                <dl className="space-y-1">
                  {items.map((item) => (
                    <div key={item.name} className="service-item">
                      <dt className="service-name">{item.name}</dt>
                      <dd className="service-price">{item.price}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <p className="footer-note">{c.services.footerNote}</p>
        </section>

        <div className="divider" />

        {/* Products */}
        <section className="services-shell">
          <header className="services-header">
            <h2 className="section-title">{c.products.sectionTitle}</h2>
          </header>
          <div className="products-grid">
            {c.products.items.map((item, idx) => (
              <article key={idx} className="product-card">
                <div className="bg-cozy/80">
                  <img
                    src="/assets/product-placeholder.png"
                    alt={item.name}
                    className="product-image"
                    loading="lazy"
                  />
                </div>
                <div className="product-body">
                  <div>
                    <p className="product-name">{item.name}</p>
                    <p className="product-note">{item.note}</p>
                  </div>
                  <a
                    href={item.url || '#'}
                    onClick={(e) => !item.url && e.preventDefault()}
                    className="product-link"
                  >
                    {item.url ? 'View' : 'Add link'}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* Contact & Hours */}
        <section id="contact" className="contact-shell">
          <header className="contact-header">
            <div>
              <p className="section-subtitle">{c.contact.sectionSubtitle}</p>
              <h2 className="section-title">{c.contact.sectionTitle}</h2>
            </div>
          </header>

          <div className="contact-card">
            <div className="contact-column">
              <p className="contact-label">{c.contact.contactLabel}</p>
              <h3 className="contact-title">{c.contact.contactTitle}</h3>
              <p className="contact-text">{c.contact.contactIntro}</p>

              <dl className="contact-list">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/60">
                    Phone
                  </dt>
                  <dd>
                    <a
                      href={`tel:+1${(c.contact.phoneRaw || c.contact.phone).replace(/\D/g, '')}`}
                      className="contact-link"
                    >
                      {c.contact.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/60">
                    Email
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${c.contact.email}`}
                      className="contact-link"
                    >
                      {c.contact.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="contact-label">Location</p>
                <p className="contact-text">
                  {c.contact.locationName}
                  <br />
                  {c.contact.locationStreet}
                  <br />
                  {c.contact.locationCity}
                </p>
              </div>

              <div className="mt-5 rounded-2xl overflow-hidden border border-charcoal/10 bg-cozy/60 shadow-soft">
                <img
                  src="/assets/acosalon.png"
                  alt="Calm seating area at A+Co Salon Suites"
                  className="h-48 w-full object-cover sm:h-56 md:h-64"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="contact-column">
              <p className="contact-label">{c.contact.hoursLabel}</p>
              <h3 className="contact-title">{c.contact.hoursTitle}</h3>

              <div className="hours-grid" aria-label="Business hours">
                {c.contact.hoursRows.map((row, i) => (
                  <div key={i} className="hours-row">
                    <span className="hours-day">{row.day}</span>
                    <span className="hours-time">{row.time}</span>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-charcoal/75">
                {c.contact.helperParagraph}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} {c.footer.copyright}</p>
          <div className="footer-links">
            <button
              type="button"
              className="footer-link"
              onClick={() => scrollToSection('top')}
            >
              {c.footer.linkTop}
            </button>
            <span className="text-charcoal/40">/</span>
            <button
              type="button"
              className="footer-link"
              onClick={() => scrollToSection('services')}
            >
              {c.footer.linkServices}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

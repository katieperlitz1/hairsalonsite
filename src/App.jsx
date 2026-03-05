import React from 'react';

const services = {
  'Hair Styling': [
    { name: "Women's Haircut", price: '$85+' },
    { name: "Men's Haircut", price: '$50+' },
    { name: 'Blow Dry', price: '$60+' },
    { name: 'Curly Haircut', price: '$110+' },
    { name: "Children's", price: '$55+' },
    { name: 'Bang Trim', price: '$15+' },
  ],
  Color: [
    { name: 'Root Refresh', price: '$89+' },
    { name: 'Gloss', price: '$40+' },
    { name: 'Color Camo', price: '$51+' },
    { name: 'Base Bump', price: '$52+' },
    { name: 'Full Highlight', price: '$165' },
    { name: 'Partial Highlight', price: '$120+' },
    { name: 'Accent Highlight', price: '$80+' },
    { name: 'Balayage', price: '$180+' },
  ],
  Treatments: [
    { name: 'Masque', price: '$15+' },
    { name: 'Serum', price: '$15+' },
    { name: 'Demineralize', price: '$15+' },
    { name: 'Clarify', price: '$25+' },
    { name: 'Deep Conditioning', price: '$30+' },
    { name: 'Bonder', price: '$30+' },
  ],
  Waxing: [
    { name: 'Lip', price: '$15' },
    { name: 'Chin', price: '$15' },
    { name: 'Eyebrow', price: '$20' },
    { name: 'Full Face', price: '$35' },
  ],
};

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function App() {
  return (
    <div className="min-h-screen bg-cozy-light text-charcoal">
      {/* Navigation */}
      <header className="nav-shell">
        <div className="nav-inner">
          <button
            className="nav-brand"
            type="button"
            onClick={() => scrollToSection('top')}
          >
            <span className="brand-text">Dane and Hair · Suite 2</span>
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('about')}
            >
              About
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('services')}
            >
              Services
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </button>
          </nav>

          <button
            type="button"
            className="btn-primary nav-cta"
            onClick={() => scrollToSection('contact')}
          >
            Book an Appointment
          </button>
        </div>
      </header>

      {/* Hero */}
      <main id="top">
        <section className="hero-shell">
          <div className="hero-accent-orb" aria-hidden="true" />
          <div className="hero-grid">
            <div>
              <p className="hero-subheading">
                A+Co Salon Suites · Simsbury, CT
              </p>

              <h1 className="hero-heading">
                Dana
                <span className="block">Carlson</span>
              </h1>

              <p className="hero-copy">
                Soft, wearable hair that feels like you. Thoughtful cuts,
                modern color, and finishing details in a calm, private suite at
                A+Co Salon Suites.
              </p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => scrollToSection('contact')}
                >
                  Book an Appointment
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => scrollToSection('services')}
                >
                  View Services
                </button>
              </div>

              {/* Removed extra repeated hero tagline to keep things minimal */}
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
                alt="Dana Carlson, stylist at Dane and Hair"
                className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] rounded-3xl object-cover"
                loading="lazy"
              />
              <div className="portrait-shadow" />
            </div>
          </div>

          <div className="about-copy-shell">
            <h2 className="about-heading">Meet Dana</h2>

            <div className="about-text">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                tempus sapien imperdiet sollicitudin, velit erat posuere dui.
                Integer egestas venenatis metus, vitae interdum ipsum, in
                laoreet dolor pretium eu.
              </p>
            </div>

            <div className="about-highlights">
              <span className="highlight-pill">
                <span className="highlight-icon" />
                <span className="highlight-text">Blonding &amp; dimension</span>
              </span>
              <span className="highlight-pill">
                <span className="highlight-icon" />
                <span className="highlight-text">Healthy, wearable color</span>
              </span>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* Services */}
        <section id="services" className="services-shell">
          <header className="services-header">
            <h2 className="section-title">Services &amp; Pricing</h2>
          </header>

          <div className="services-grid">
            {Object.entries(services).map(([category, items]) => (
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

          <p className="footer-note">
            *All pricing are starting points and may take multiple services to
            reach your desired result.
          </p>
        </section>

        <div className="divider" />

        {/* Products */}
        <section className="services-shell">
          <header className="services-header">
            <h2 className="section-title">Favorite Products</h2>
          </header>
          <div className="products-grid">
            {[1, 2, 3].map((idx) => (
              <article key={idx} className="product-card">
                <div className="bg-cozy/80">
                  <img
                    src="/assets/product-placeholder.png"
                    alt="Product placeholder"
                    className="product-image"
                    loading="lazy"
                  />
                </div>
                <div className="product-body">
                  <div>
                    <p className="product-name">Product name</p>
                    <p className="product-note">
                      Add a short note and your affiliate link.
                    </p>
                  </div>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="product-link"
                  >
                    Add link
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
              <p className="section-subtitle">Contact &amp; Hours</p>
              <h2 className="section-title">
                Ready when you are to love your hair.
              </h2>
            </div>
          </header>

          <div className="contact-card">
            {/* Contact Details */}
            <div className="contact-column">
              <p className="contact-label">Direct Contact</p>
              <h3 className="contact-title">Book with Dana</h3>
              <p className="contact-text">
                For appointments, questions about services, or to discuss your
                hair goals before booking, reach out directly using the details
                below.
              </p>

              <dl className="contact-list">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/60">
                    Phone
                  </dt>
                  <dd>
                    <a href="tel:+18603067666" className="contact-link">
                      (860) 306-7666
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/60">
                    Email
                  </dt>
                  <dd>
                    <a
                      href="mailto:DaneandHair@gmail.com"
                      className="contact-link"
                    >
                      DaneandHair@gmail.com
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="contact-label">Location</p>
                <p className="contact-text">
                  A+Co Salon Suites
                  <br />
                  2 Gordon Street, Suite 2
                  <br />
                  Simsbury, CT 06070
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

            {/* Hours */}
            <div className="contact-column">
              <p className="contact-label">Hours</p>
              <h3 className="contact-title">Suite Schedule</h3>

              <div className="hours-grid" aria-label="Business hours">
                <div className="hours-row">
                  <span className="hours-day">Tue · Wed</span>
                  <span className="hours-time">8:45am – 5:00pm</span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Thu</span>
                  <span className="hours-time">12:00pm – 8:00pm</span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Fri</span>
                  <span className="hours-time">8:45am – 1:45pm</span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Sat · Sun · Mon</span>
                  <span className="hours-time">Closed</span>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-charcoal/75">
                If you&apos;re unsure which services to book or need help
                building a maintenance plan, feel free to call or email before
                scheduling so we can choose the right services for your hair.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} Dane and Hair · Suite 2 · Dana
            Carlson.
          </p>
          <div className="footer-links">
            <button
              type="button"
              className="footer-link"
              onClick={() => scrollToSection('top')}
            >
              Back to top
            </button>
            <span className="text-charcoal/40">/</span>
            <button
              type="button"
              className="footer-link"
              onClick={() => scrollToSection('services')}
            >
              View services
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;


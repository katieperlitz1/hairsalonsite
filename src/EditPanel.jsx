import React, { useState, useEffect } from 'react';
import { cloneContent } from './content';

function Field({ label, value, onChange, multiline }) {
  const id = label.replace(/\s+/g, '-').toLowerCase();
  return (
    <div className="mb-3">
      <label htmlFor={id} className="mb-1 block text-xs font-medium uppercase tracking-wide text-charcoal/70">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-charcoal/20 bg-white px-3 py-2 text-sm text-charcoal focus:border-charcoal/40 focus:outline-none"
        />
      ) : (
        <input
          type="text"
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-charcoal/20 bg-white px-3 py-2 text-sm text-charcoal focus:border-charcoal/40 focus:outline-none"
        />
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="border-b border-charcoal/10 pb-6 mb-6">
      <h3 className="mb-4 font-playfair text-lg text-charcoal">{title}</h3>
      {children}
    </div>
  );
}

export default function EditPanel({ content, onSave, onClose }) {
  const [form, setForm] = useState(() => cloneContent(content));
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    setForm(cloneContent(content));
  }, [content]);

  const update = (section, key, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: typeof key === 'string' ? { ...prev[section], [key]: value } : { ...prev[section], ...key },
    }));
  };

  const handleSave = async () => {
    setSaveError(null);
    try {
      await onSave(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setSaveError(err.message || 'Save failed');
    }
  };

  const setServicesCategories = (categories) => {
    setForm((prev) => ({
      ...prev,
      services: { ...prev.services, categories },
    }));
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-charcoal/10 px-4 py-3">
        <h2 className="font-playfair text-lg text-charcoal">Edit content</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-black"
          >
            {saved ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium uppercase tracking-wide text-charcoal/70 hover:text-charcoal"
          >
            Done
          </button>
        </div>
        {saveError && <p className="px-4 py-1 text-xs text-red-600">{saveError}</p>}
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <Section title="Hero">
          <Field label="Subheading" value={form.hero.subheading} onChange={(v) => update('hero', 'subheading', v)} />
          <Field label="First name" value={form.hero.firstName} onChange={(v) => update('hero', 'firstName', v)} />
          <Field label="Last name" value={form.hero.lastName} onChange={(v) => update('hero', 'lastName', v)} />
          <Field label="Copy" value={form.hero.copy} onChange={(v) => update('hero', 'copy', v)} multiline />
          <Field label="Primary CTA" value={form.hero.ctaPrimary} onChange={(v) => update('hero', 'ctaPrimary', v)} />
          <Field label="Secondary CTA" value={form.hero.ctaSecondary} onChange={(v) => update('hero', 'ctaSecondary', v)} />
        </Section>

        <Section title="Nav">
          <Field label="Brand text" value={form.nav.brandText} onChange={(v) => update('nav', 'brandText', v)} />
          {form.nav.links.map((link, i) => (
            <Field
              key={link.sectionId}
              label={`Nav link ${i + 1}`}
              value={link.label}
              onChange={(v) => {
                setForm((prev) => {
                  const next = cloneContent(prev);
                  next.nav.links[i] = { ...next.nav.links[i], label: v };
                  return next;
                });
              }}
            />
          ))}
          <Field label="CTA button" value={form.nav.cta} onChange={(v) => update('nav', 'cta', v)} />
        </Section>

        <Section title="About">
          <Field label="Heading" value={form.about.heading} onChange={(v) => update('about', 'heading', v)} />
          <Field label="Paragraph" value={form.about.paragraph} onChange={(v) => update('about', 'paragraph', v)} multiline />
          <div className="mb-3">
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-charcoal/70">
              Highlights (one per line)
            </label>
            <textarea
              value={form.about.highlights.join('\n')}
              onChange={(e) => update('about', 'highlights', e.target.value.split('\n').filter(Boolean))}
              rows={3}
              className="w-full rounded-lg border border-charcoal/20 bg-white px-3 py-2 text-sm text-charcoal focus:border-charcoal/40 focus:outline-none"
            />
          </div>
        </Section>

        <Section title="Services">
          <Field label="Section title" value={form.services.sectionTitle} onChange={(v) => update('services', 'sectionTitle', v)} />
          <Field label="Footer note" value={form.services.footerNote} onChange={(v) => update('services', 'footerNote', v)} multiline />
          <div className="mb-3">
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-charcoal/70">
              Categories (JSON)
            </label>
            <textarea
              value={JSON.stringify(form.services.categories, null, 2)}
              onChange={(e) => {
                try {
                  const parsed = JSON.parse(e.target.value);
                  if (parsed && typeof parsed === 'object') setServicesCategories(parsed);
                } catch (_) {}
              }}
              rows={12}
              className="font-mono w-full rounded-lg border border-charcoal/20 bg-white px-3 py-2 text-xs text-charcoal focus:border-charcoal/40 focus:outline-none"
            />
          </div>
        </Section>

        <Section title="Products">
          <Field label="Section title" value={form.products.sectionTitle} onChange={(v) => update('products', 'sectionTitle', v)} />
          {form.products.items.map((item, i) => (
            <div key={i} className="mb-4 rounded-lg border border-charcoal/10 p-3">
              <Field label="Product name" value={item.name} onChange={(v) => setForm((prev) => { const n = cloneContent(prev); n.products.items[i].name = v; return n; })} />
              <Field label="Note" value={item.note} onChange={(v) => setForm((prev) => { const n = cloneContent(prev); n.products.items[i].note = v; return n; })} />
              <Field label="URL" value={item.url} onChange={(v) => setForm((prev) => { const n = cloneContent(prev); n.products.items[i].url = v; return n; })} />
            </div>
          ))}
        </Section>

        <Section title="Contact">
          <Field label="Section subtitle" value={form.contact.sectionSubtitle} onChange={(v) => update('contact', 'sectionSubtitle', v)} />
          <Field label="Section title" value={form.contact.sectionTitle} onChange={(v) => update('contact', 'sectionTitle', v)} />
          <Field label="Contact label" value={form.contact.contactLabel} onChange={(v) => update('contact', 'contactLabel', v)} />
          <Field label="Contact title" value={form.contact.contactTitle} onChange={(v) => update('contact', 'contactTitle', v)} />
          <Field label="Contact intro" value={form.contact.contactIntro} onChange={(v) => update('contact', 'contactIntro', v)} multiline />
          <Field label="Phone" value={form.contact.phone} onChange={(v) => update('contact', 'phone', v)} />
          <Field label="Phone raw (digits)" value={form.contact.phoneRaw} onChange={(v) => update('contact', 'phoneRaw', v)} />
          <Field label="Email" value={form.contact.email} onChange={(v) => update('contact', 'email', v)} />
          <Field label="Location name" value={form.contact.locationName} onChange={(v) => update('contact', 'locationName', v)} />
          <Field label="Street" value={form.contact.locationStreet} onChange={(v) => update('contact', 'locationStreet', v)} />
          <Field label="City state zip" value={form.contact.locationCity} onChange={(v) => update('contact', 'locationCity', v)} />
          <Field label="Hours label" value={form.contact.hoursLabel} onChange={(v) => update('contact', 'hoursLabel', v)} />
          <Field label="Hours title" value={form.contact.hoursTitle} onChange={(v) => update('contact', 'hoursTitle', v)} />
          {form.contact.hoursRows.map((row, i) => (
            <div key={i} className="mb-2 flex gap-2">
              <input
                type="text"
                value={row.day}
                onChange={(e) => setForm((prev) => { const n = cloneContent(prev); n.contact.hoursRows[i].day = e.target.value; return n; })}
                placeholder="Day"
                className="flex-1 rounded border border-charcoal/20 px-2 py-1 text-sm"
              />
              <input
                type="text"
                value={row.time}
                onChange={(e) => setForm((prev) => { const n = cloneContent(prev); n.contact.hoursRows[i].time = e.target.value; return n; })}
                placeholder="Time"
                className="flex-1 rounded border border-charcoal/20 px-2 py-1 text-sm"
              />
            </div>
          ))}
          <Field label="Helper paragraph" value={form.contact.helperParagraph} onChange={(v) => update('contact', 'helperParagraph', v)} multiline />
        </Section>

        <Section title="Footer">
          <Field label="Copyright" value={form.footer.copyright} onChange={(v) => update('footer', 'copyright', v)} />
          <Field label="Link top" value={form.footer.linkTop} onChange={(v) => update('footer', 'linkTop', v)} />
          <Field label="Link services" value={form.footer.linkServices} onChange={(v) => update('footer', 'linkServices', v)} />
        </Section>
      </div>
    </div>
  );
}

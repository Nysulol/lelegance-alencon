"use client";

import { FormEvent, useState } from "react";
import { EMAIL, PHONE, SERVICE_OPTIONS, SOCIAL_LINKS } from "@/lib/data";

function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="contact__email-row">
      <span>{email}</span>
      <button
        type="button"
        className={`contact__copy-btn${copied ? " contact__copy-btn--copied" : ""}`}
        onClick={handleCopy}
        aria-label={copied ? "Email copié" : "Copier l'email"}
      >
        <CopyIcon />
        {copied ? "Copié" : "Copier"}
      </button>
    </div>
  );
}

function FormSuccess() {
  return (
    <div className="form-success">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
      <h3>Demande envoyée !</h3>
      <p>
        Merci pour votre message. Nous vous recontacterons très rapidement pour confirmer votre
        rendez-vous.
      </p>
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Réservation</span>
          <h2 className="section-title">Prendre rendez-vous</h2>
          <p className="section-subtitle">
            Nous vous accueillons au centre-ville d&apos;Alençon, à deux pas du quartier historique
            et de la Basilique Notre-Dame.
          </p>
        </div>

        <div className="contact__layout">
          <div className="contact__infos">
            <div className="contact__card">
              <h3>Informations</h3>
              <ul className="contact__list">
                <li>
                  <LocationIcon />
                  <div>
                    <strong>Adresse</strong>
                    <span>12 Grande Rue, 61000 Alençon</span>
                  </div>
                </li>
                <li>
                  <PhoneIcon />
                  <div>
                    <strong>Téléphone</strong>
                    <span>{PHONE}</span>
                  </div>
                </li>
                <li>
                  <EmailIcon />
                  <div>
                    <strong>Email</strong>
                    <EmailCopy email={EMAIL} />
                  </div>
                </li>
                <li>
                  <InstagramIcon />
                  <div>
                    <strong>Instagram</strong>
                    <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                      @lelegance.alencon
                    </a>
                  </div>
                </li>
                <li>
                  <FacebookIcon />
                  <div>
                    <strong>Facebook</strong>
                    <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">
                      L&apos;Élégance Coiffure Alençon
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="contact__card">
              <h3>Horaires</h3>
              <ul className="contact__horaires">
                <li>
                  <span>Lundi</span>
                  <span className="contact__closed">Fermé</span>
                </li>
                <li>
                  <span>Mardi – Vendredi</span>
                  <span>9h – 19h</span>
                </li>
                <li>
                  <span>Samedi</span>
                  <span>8h – 17h</span>
                </li>
                <li>
                  <span>Dimanche</span>
                  <span className="contact__closed">Fermé</span>
                </li>
              </ul>
              <p className="contact__repere">
                Centre-ville, quartier historique, proche Basilique Notre-Dame. Parking à
                proximité.
              </p>
            </div>

            <a
              href={SOCIAL_LINKS.planity}
              className="btn btn--gold contact__planity"
              target="_blank"
              rel="noopener noreferrer"
            >
              Réserver sur Planity
            </a>
          </div>

          <div className="contact__right">
            {submitted ? (
              <div className="contact__form">
                <FormSuccess />
              </div>
            ) : (
              <form className="contact__form" id="contactForm" onSubmit={handleSubmit}>
                <h3>Envoyer une demande</h3>
                <div className="form-group">
                  <label htmlFor="nom">Nom</label>
                  <input type="text" id="nom" name="nom" placeholder="Votre nom" required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="votre@email.fr"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="telephone">Téléphone</label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      placeholder="06 00 00 00 00"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service souhaité</label>
                  <select id="service" name="service" defaultValue="">
                    <option value="" disabled>
                      Choisir une prestation
                    </option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Votre message ou disponibilités souhaitées…"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn--dark btn--full">
                  Envoyer ma demande
                </button>
              </form>
            )}

            <div className="contact__map">
              <iframe
                title="Localisation L'Élégance — 12 Grande Rue, Alençon"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2656.5!2d0.085!3d48.431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e1d5e8c8c8c8c9%3A0x0!2sGrande%20Rue%2C%2061000%20Alen%C3%A7on!5e0!3m2!1sfr!2sfr!4v1700000000000"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

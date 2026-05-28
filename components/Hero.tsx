import Image from "next/image";
import Link from "next/link";

const REASSURANCE = [
  "Conseil personnalisé",
  "Produits professionnels",
  "Centre-ville d'Alençon",
];

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="hero__bg-decor" aria-hidden="true">
        <div className="hero__circle"></div>
        <div className="hero__line"></div>
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="badge">Salon de coiffure mixte · Alençon</span>
          <h1 className="hero__title">
            Votre beauté,
            <br />
            notre <em>passion</em>
          </h1>
          <p className="hero__text">
            Coupes sur-mesure, colorations lumineuses et soins capillaires dans un cadre
            chaleureux au cœur de l&apos;Orne.
          </p>
          <div className="hero__actions">
            <Link href="#contact" className="btn btn--dark">
              Prendre RDV
            </Link>
            <Link href="#prestations" className="btn btn--outline">
              Voir les prestations
            </Link>
          </div>
          <div className="hero__social-proof">
            <span className="hero__stars">★★★★★</span>
            <span className="hero__rating">4,9 — +200 clientes satisfaites</span>
          </div>
          <ul className="hero__reassurance">
            {REASSURANCE.map((item) => (
              <li key={item}>
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__visual">
          <div className="hero__image-wrap">
            <Image
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
              alt="Intérieur chaleureux du salon L'Élégance à Alençon"
              className="hero__image"
              width={800}
              height={520}
              priority
            />
          </div>
          <div className="hero__float-card">
            <div className="hero__float-icon">
              <StarIcon />
            </div>
            <div>
              <strong>Diagnostic personnalisé offert</strong>
              <span>Salon mixte · Alençon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { REVIEWS } from "@/lib/data";

export default function Avis() {
  return (
    <section className="avis section" id="avis">
      <div className="container">
        <div className="section-header section-header--light">
          <span className="section-label">Témoignages</span>
          <h2 className="section-title">Elles et ils nous font confiance</h2>
          <p className="section-subtitle">
            Une expérience chaleureuse, des conseils personnalisés et des résultats qui durent.
          </p>
        </div>

        <div className="avis__summary">
          <div className="avis__score">
            <span className="avis__score-number">4,9</span>
            <span className="avis__score-stars">★★★★★</span>
            <span className="avis__score-label">Note moyenne</span>
          </div>
          <div className="avis__count">
            <strong>+200</strong>
            <span>clientes satisfaites</span>
          </div>
        </div>

        <div className="avis__grid">
          {REVIEWS.map((review) => (
            <blockquote key={review.author} className="avis-card">
              <div className="avis-card__stars">★★★★★</div>
              <p>{review.text}</p>
              <footer>{review.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

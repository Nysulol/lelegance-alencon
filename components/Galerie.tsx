import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/data";

export default function Galerie() {
  return (
    <section className="galerie section" id="galerie">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Inspirations</span>
          <h2 className="section-title">Galerie</h2>
          <p className="section-subtitle">
            Quelques inspirations de coupes, couleurs et ambiances pour imaginer votre prochain
            rendez-vous.
          </p>
        </div>

        <div className="galerie__grid">
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.caption} className={`galerie__item${item.className ? ` ${item.className}` : ""}`}>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.className?.includes("wide") ? 800 : 600}
                height={260}
                loading="lazy"
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

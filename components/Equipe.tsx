import Image from "next/image";
import { TEAM_MEMBERS } from "@/lib/data";

export default function Equipe() {
  return (
    <section className="equipe section" id="equipe">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Notre équipe</span>
          <h2 className="section-title">Une équipe à votre écoute</h2>
          <p className="section-subtitle">
            Trois profils complémentaires pour vous conseiller avec attention, précision et
            bienveillance.
          </p>
        </div>

        <div className="equipe__grid">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="equipe-card">
              <div className="equipe-card__photo">
                <Image
                  src={member.image}
                  alt={member.alt}
                  width={400}
                  height={320}
                  loading="lazy"
                />
              </div>
              <div className="equipe-card__body">
                <h3>{member.name}</h3>
                <p className="equipe-card__role">{member.role}</p>
                <p className="equipe-card__specialty">{member.specialty}</p>
                <div className="equipe-card__divider"></div>
                <p className="equipe-card__text">{member.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

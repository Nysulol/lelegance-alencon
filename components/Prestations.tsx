"use client";

import { useState } from "react";
import {
  PRESTATION_TABS,
  PRESTATIONS,
  type PrestationCategory,
} from "@/lib/data";

function PrestationCard({
  title,
  description,
  price,
  popular,
}: {
  title: string;
  description: string;
  price: string;
  popular?: boolean;
}) {
  return (
    <article className={`prestation-card${popular ? " prestation-card--popular" : ""}`}>
      {popular && <span className="prestation-card__badge">Populaire</span>}
      <div className="prestation-card__info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <span className="prestation-card__price">{price}</span>
    </article>
  );
}

export default function Prestations() {
  const [activeTab, setActiveTab] = useState<PrestationCategory>("femme");

  return (
    <section className="prestations section" id="prestations">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Tarifs</span>
          <h2 className="section-title">Nos prestations</h2>
          <p className="section-subtitle">
            Des services pensés pour sublimer chaque style, du brushing quotidien au relooking
            complet.
          </p>
        </div>

        <div className="tabs" role="tablist" aria-label="Catégories de prestations">
          {PRESTATION_TABS.map(({ id, label }) => (
            <button
              key={id}
              className={`tabs__btn${activeTab === id ? " active" : ""}`}
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {PRESTATION_TABS.map(({ id }) => (
          <div
            key={id}
            className={`prestations__grid${activeTab === id ? " active" : ""}`}
            id={`tab-${id}`}
            role="tabpanel"
            hidden={activeTab !== id}
          >
            {PRESTATIONS[id].map((prestation) => (
              <PrestationCard key={prestation.title} {...prestation} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

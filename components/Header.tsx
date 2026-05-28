"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 120;
      const sections = document.querySelectorAll("section[id]");

      sections.forEach((section) => {
        const top = (section as HTMLElement).offsetTop;
        const height = (section as HTMLElement).offsetHeight;
        const id = section.getAttribute("id");

        if (id && scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`} id="header">
      <div className="container header__inner">
        <Link href="#accueil" className="header__logo" onClick={closeMenu}>
          <span className="header__logo-name">L&apos;Élégance</span>
          <span className="header__logo-sub">Coiffure · Alençon</span>
        </Link>

        <nav
          className={`header__nav${menuOpen ? " open" : ""}`}
          id="nav"
          aria-label="Navigation principale"
        >
          <ul className="header__nav-list">
            {NAV_LINKS.map(({ href, label }) => {
              const id = href.slice(1);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`header__nav-link${activeSection === id ? " active" : ""}`}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link href="#contact" className="btn btn--dark header__cta">
          Prendre RDV
        </Link>

        <button
          className={`header__burger${menuOpen ? " open" : ""}`}
          id="burger"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

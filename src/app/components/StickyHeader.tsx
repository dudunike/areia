"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ShieldLogo } from "./ShieldLogo";

const WA_LINK =
  "https://api.whatsapp.com/send/?phone=5534997630219&text=Ol%C3%A1%21+Vi+o+perfil+de+voc%C3%AAs+no+Instagram+e+tenho+interesse+em+comprar+areia.+Podem+me+ajudar+com+um+or%C3%A7amento%3F";

const navLinks = [
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#produtos", label: "Produtos" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#localizacao", label: "Localização" },
  { href: "#faq", label: "Dúvidas" },
];

export default function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* ── Promo bar ── */}
      <div className="bg-gold text-white text-center px-4 py-1.5 leading-snug">
        {/* Mobile: texto curto */}
        <p className="text-xs font-bold sm:hidden">
          Frete Grátis a partir de 6m³ em Uberaba — Consulte preços!
        </p>
        {/* Desktop: texto completo */}
        <p className="hidden sm:block text-sm font-bold">
          Promoção — Areia Fina e Média — Frete Grátis a partir de 6 m³ em toda
          Uberaba. Consulte preços!
        </p>
      </div>

      {/* ── Nav bar ── */}
      <nav
        className={`transition-all duration-300 ${
          scrolled ? "bg-black/95 shadow-xl" : "bg-black/20 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2">
            <ShieldLogo size={34} />
            <span className="font-heading font-bold text-gold text-base hidden sm:block leading-none">
              L&V{" "}
              <span className="text-white font-normal text-sm">AREAL</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex gap-6 text-sm font-semibold text-white list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-gold transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA button — desktop only */}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 bg-cta text-white px-4 py-2 rounded text-sm font-bold uppercase hover:opacity-90 transition-opacity"
          >
            <WhatsAppIcon />
            Orçamento Grátis
          </a>

          {/* Mobile: WA button + burger */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-cta text-white px-3 py-1.5 rounded text-xs font-bold uppercase"
            >
              <WhatsAppIcon />
              <span className="hidden xs:inline">Orçamento</span>
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-1.5"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-black/97 px-4 pb-5 border-t border-white/10">
            <ul className="flex flex-col list-none m-0 p-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block py-3.5 border-b border-white/10 text-white font-semibold text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-center gap-2 bg-cta text-white px-4 py-3 rounded font-bold uppercase text-sm w-full"
            >
              <WhatsAppIcon />
              Orçamento Grátis pelo WhatsApp
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

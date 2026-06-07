"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { ShieldLogo } from "./ShieldLogo";

export const WA_LINK =
  "https://api.whatsapp.com/send/?phone=5534997630219&text=Ol%C3%A1%21+Vi+o+perfil+de+voc%C3%AAs+no+Instagram+e+tenho+interesse+em+comprar+areia.+Podem+me+ajudar+com+um+or%C3%A7amento%3F";

const HEADLINE =
  "Areia de Porto Direto na Sua Obra — Preço de Quem Produz, Entrega em Uberaba no Mesmo Dia.";

const words = HEADLINE.split(" ");
const GOLD_WORDS = new Set(["Porto", "Preço", "Produz,"]);

const STAGGER_BASE = 0.25;
const STAGGER_STEP = 0.065;

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background: desktop */}
      <div className="hidden md:block absolute inset-0">
        <Image
          src="/images/hero-desktop.png"
          alt="Porto de areia LV Mineração ao pôr do sol com caminhão e pá-carregadeira"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          quality={90}
        />
      </div>

      {/* Background: mobile */}
      <div className="md:hidden absolute inset-0">
        <Image
          src="/images/hero-mobile.png"
          alt="Porto de areia LV Mineração ao pôr do sol"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          quality={90}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

      {/* Content */}
      {/* pt compensates fixed header: promobar (~30px mobile / 38px desktop) + nav (56px / 64px) */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 text-center pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex justify-center mb-6 sm:mb-8"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28">
            <ShieldLogo size={112} />
          </div>
        </motion.div>

        {/* H1 — word-by-word slide */}
        <h1
          className="font-heading font-bold text-white text-2xl sm:text-3xl md:text-[2.7rem] leading-tight mb-5 drop-shadow-lg"
          aria-label={HEADLINE}
        >
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.5,
                delay: STAGGER_BASE + i * STAGGER_STEP,
                ease: "easeOut",
              }}
              className="inline-block mr-[0.22em] last:mr-0"
            >
              {GOLD_WORDS.has(w) ? (
                <span className="text-gold">{w}</span>
              ) : (
                w
              )}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.65, delay: 1.15, ease: "easeOut" }}
          className="text-white/88 text-base sm:text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow"
        >
          Atendemos Uberaba e toda a região com{" "}
          <strong className="text-white">frota própria</strong>. Frete grátis a
          partir de 6m³. Orçamento grátis pelo WhatsApp —{" "}
          <strong className="text-white">respondemos em minutos.</strong>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.48, type: "spring", stiffness: 220, damping: 18 }}
        >
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-cta text-white font-bold uppercase rounded
              w-full max-w-xs sm:w-auto sm:max-w-none
              px-6 py-3.5 text-sm sm:px-8 sm:py-4 sm:text-base
              hover:opacity-90 active:scale-95 transition-all duration-200 shadow-xl shadow-black/30"
          >
            <MessageCircle size={20} />
            Quero Meu Orçamento Grátis
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8, ease: "easeOut" }}
          className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-5 text-white/70 text-xs sm:text-sm"
        >
          <div className="flex items-center gap-1.5">
            <span className="text-gold text-lg sm:text-xl leading-none">★★★★★</span>
            <span>+800 clientes atendidos</span>
          </div>
          <span className="hidden sm:block text-white/25">|</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-gold" />
            <span>Licença Ambiental Regulada</span>
          </div>
          <span className="hidden sm:block text-white/25">|</span>
          <div className="flex items-center gap-1.5">
            <span className="text-gold font-bold">PIX</span>
            <span>· Débito · Crédito</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

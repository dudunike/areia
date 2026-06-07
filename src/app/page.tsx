import {
  Factory,
  Handshake,
  MapPin,
  Truck,
  Star,
  MessageCircle,
  CheckCheck,
  Leaf,
  CreditCard,
  Phone,
  ShieldCheck,
} from "lucide-react";
import StickyHeader from "./components/StickyHeader";
import FAQAccordion from "./components/FAQAccordion";
import FadeUp from "./components/FadeUp";
import SlideIn from "./components/SlideIn";
import HeroSection from "./components/HeroSection";
import Reviews from "./components/Reviews";
import MapSection from "./components/MapSection";
import { ShieldLogo } from "./components/ShieldLogo";

const WA_LINK =
  "https://api.whatsapp.com/send/?phone=5534997630219&text=Ol%C3%A1%21+Vi+o+perfil+de+voc%C3%AAs+no+Instagram+e+tenho+interesse+em+comprar+areia.+Podem+me+ajudar+com+um+or%C3%A7amento%3F";

function CTAButton({
  href,
  children,
  large = false,
  outline = false,
  fullMobile = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  large?: boolean;
  outline?: boolean;
  fullMobile?: boolean;
  className?: string;
}) {
  const widthCls = fullMobile ? "w-full sm:w-auto" : "";
  const sizeCls = large
    ? "px-6 py-3.5 text-sm sm:px-8 sm:py-4 sm:text-base"
    : "px-5 py-2.5 text-sm";

  if (outline) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 border-2 border-gold text-gold font-bold uppercase rounded hover:bg-gold hover:text-white transition-all duration-200 ${sizeCls} ${widthCls} ${className}`}
      >
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-cta text-white font-bold uppercase rounded hover:opacity-90 active:scale-95 transition-all duration-200 shadow-lg shadow-black/10 ${sizeCls} ${widthCls} ${className}`}
    >
      {children}
    </a>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gold font-bold tracking-widest text-xs uppercase mb-2">
      {children}
    </p>
  );
}

function GoldDivider() {
  return <div className="w-12 h-1 bg-gold rounded-full mx-auto mt-4 mb-6" />;
}

function WhatsAppFloatIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Fixed header */}
      <StickyHeader />

      {/* Floating WhatsApp */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="fixed bottom-6 right-5 z-50 w-14 h-14 flex items-center justify-center rounded-full shadow-2xl"
        style={{ backgroundColor: "#25D366" }}
      >
        <span
          className="absolute inset-0 rounded-full animate-ping-slow"
          style={{ backgroundColor: "#25D366" }}
        />
        <span className="relative z-10">
          <WhatsAppFloatIcon />
        </span>
      </a>

      <main>
        {/* ═══════════════════════════════════════════
            SEÇÃO 1 — HERO (animação palavra por palavra)
        ═══════════════════════════════════════════ */}
        <HeroSection />

        {/* ═══════════════════════════════════════════
            SEÇÃO 2 — CARDS DE DIFERENCIAIS
        ═══════════════════════════════════════════ */}
        <section id="diferenciais" className="bg-white py-16 px-5">
          <div className="max-w-5xl mx-auto">
            <SlideIn from="left">
              <div className="text-center mb-12">
                <SectionLabel>Por Que Escolher a LV</SectionLabel>
                <h2 className="font-heading font-semibold text-dark text-2xl md:text-3xl">
                  Direto da Fonte — Sem Intermediários
                </h2>
                <GoldDivider />
                <p className="text-gray-500 max-w-lg mx-auto">
                  Produzimos, estocamos e entregamos. É isso que nos permite
                  praticar o melhor preço de Uberaba.
                </p>
              </div>
            </SlideIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Factory size={44} className="text-gold" />,
                  title: "Somos Fabricantes",
                  body: "Produzimos a areia que vendemos, direto do nosso porto para a sua obra. Sem traversadores, preço saindo da produção.",
                  delay: 0,
                  from: "left" as const,
                },
                {
                  icon: <Handshake size={44} className="text-gold" />,
                  title: "Depósito Próprio em Uberaba",
                  body: "Estoque próprio dentro de Uberaba agiliza distribuição e garante disponibilidade imediata para sua obra.",
                  delay: 0.1,
                  from: "up" as const,
                },
                {
                  icon: <MapPin size={44} className="text-gold" />,
                  title: "Localização Estratégica",
                  body: "Rua Ricardo Leite Barbosa, nº 150 — Recreio dos Bandeirantes, Uberaba/MG. Frota saindo direto daqui para sua obra.",
                  delay: 0.2,
                  from: "right" as const,
                },
              ].map((card, i) => (
                <SlideIn key={i} from={card.from} delay={card.delay}>
                  <div className="flex flex-col items-center text-center p-7 rounded-2xl border border-gray-100 hover:border-gold/30 hover:shadow-xl transition-all duration-300 group">
                    <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                      {card.icon}
                    </div>
                    <h3 className="font-heading font-semibold text-gold text-lg mb-3">
                      {card.title}
                    </h3>
                    <p className="text-dark text-sm leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </SlideIn>
              ))}
            </div>

            <FadeUp delay={0.3}>
              <div className="text-center mt-12">
                <CTAButton href={WA_LINK} large>
                  <MessageCircle size={20} />
                  Quero Preço Direto do Porto
                </CTAButton>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SEÇÃO 3 — FAIXA AMBIENTAL
        ═══════════════════════════════════════════ */}
        <section className="bg-gold py-12 px-5">
          <FadeUp>
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Leaf size={26} className="text-white" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-white text-xl md:text-2xl leading-snug mb-3">
                Extração com Licenciamento Ambiental Regular
              </h3>
              <p className="text-white/88 text-base md:text-lg max-w-xl mx-auto">
                Toda a nossa operação é autorizada e fiscalizada pelos órgãos
                ambientais competentes. Você compra com a tranquilidade de estar
                apoiando uma empresa responsável.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-4">
                {["Licença COPAM/MG", "Operação Regularizada", "Extração Sustentável"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full border border-white/30"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </FadeUp>
        </section>

        {/* ═══════════════════════════════════════════
            SEÇÃO 4 — PRODUTOS
        ═══════════════════════════════════════════ */}
        <section id="produtos" className="bg-white py-16 px-5">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <SlideIn from="left">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  {/* Fallback gradient while image loads or if missing */}
                  <div
                    className="aspect-[4/3] md:aspect-[3/4] bg-cover bg-center bg-gray-300"
                    style={{
                      backgroundImage: "url('/images/hero-desktop.png')",
                      backgroundPosition: "center 30%",
                    }}
                    role="img"
                    aria-label="Operação de extração de areia LV Mineração"
                  />
                  {/* Gold badge overlay */}
                  <div className="absolute bottom-5 left-5 bg-black/75 backdrop-blur-sm text-white text-sm px-4 py-2.5 rounded-xl flex items-center gap-2">
                    <ShieldCheck size={16} className="text-gold" />
                    <span className="font-semibold">Areia com qualidade garantida</span>
                  </div>
                </div>
              </SlideIn>

              {/* Text */}
              <SlideIn from="right" delay={0.15}>
                <div>
                  <SectionLabel>Nossos Produtos</SectionLabel>
                  <h2 className="font-heading font-semibold text-dark text-2xl md:text-3xl mb-2">
                    Todos os Tipos de Areia para Sua Obra
                  </h2>
                  <div className="w-12 h-1 bg-gold rounded-full mb-5" />
                  <p className="text-gray-500 mb-7 leading-relaxed">
                    Areia de qualidade com granulometria controlada, direto da
                    LV Mineração. Preço de quem produz, entrega de quem tem
                    frota própria.
                  </p>

                  <ul className="space-y-5 mb-8">
                    {[
                      {
                        name: "Areia Fina",
                        desc: "Granulometria fina, ideal para rebocos, massa de assentamento e acabamentos perfeitos. Deixa a superfície lisa e sem imperfeições.",
                      },
                      {
                        name: "Areia Média / Grossa",
                        desc: "Granulometria intermediária, versátil e resistente. Indicada para concreto, contrapiso, fundações e laje. A base sólida que toda obra precisa.",
                      },
                    ].map((item) => (
                      <li key={item.name} className="flex gap-3 items-start">
                        <Star
                          size={18}
                          className="text-gold mt-0.5 shrink-0"
                          fill="currentColor"
                        />
                        <div>
                          <span className="font-bold text-dark text-sm">
                            {item.name}:{" "}
                          </span>
                          <span className="text-gray-600 text-sm leading-relaxed">
                            {item.desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <CTAButton href={WA_LINK} large fullMobile>
                      <MessageCircle size={20} />
                      Pedir Orçamento por Tipo
                    </CTAButton>
                    <CTAButton href={WA_LINK} outline large fullMobile>
                      Ver Preços
                    </CTAButton>
                  </div>
                </div>
              </SlideIn>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SEÇÃO 5 — AVALIAÇÕES 5 ESTRELAS
        ═══════════════════════════════════════════ */}
        <section id="avaliacoes">
          <Reviews />
        </section>

        {/* ═══════════════════════════════════════════
            SEÇÃO 6 — BENEFÍCIOS
        ═══════════════════════════════════════════ */}
        <section id="beneficios" className="bg-gray-50 py-16 px-5">
          <div className="max-w-5xl mx-auto">
            <SlideIn from="left">
              <div className="text-center mb-12">
                <SectionLabel>Vantagens Exclusivas</SectionLabel>
                <h2 className="font-heading font-semibold text-dark text-2xl md:text-3xl">
                  Compre Direto de Quem Produz
                </h2>
                <GoldDivider />
                <p className="text-gray-500 max-w-xl mx-auto">
                  Quando você compra na fonte, elimina o atravessador e paga
                  menos. É matemática.
                </p>
              </div>
            </SlideIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <Truck size={30} className="text-gold" />,
                  title: "Entrega Rápida por Caminhão",
                  body: "Frota própria com entrega ágil em Uberaba e região. Frete grátis a partir de 6m³. Sua obra não para.",
                  from: "left" as const,
                  delay: 0,
                },
                {
                  icon: <CheckCheck size={30} className="text-gold" />,
                  title: "Qualidade e Granulometria Controladas",
                  body: "Areia limpa, livre de impurezas, com granulometria testada. Extraída responsavelmente com licença ambiental.",
                  from: "right" as const,
                  delay: 0.1,
                },
                {
                  icon: <MessageCircle size={30} className="text-gold" />,
                  title: "Orçamento em Minutos pelo WhatsApp",
                  body: "Sem burocracia. Chama no WhatsApp, informa quantidade e tipo — recebe o preço em minutos. Simples assim.",
                  from: "left" as const,
                  delay: 0.15,
                },
                {
                  icon: <CreditCard size={30} className="text-gold" />,
                  title: "Pagamento Facilitado",
                  body: "Aceitamos PIX, cartão de débito e cartão de crédito sob consulta. Facilidade para focar na obra.",
                  from: "right" as const,
                  delay: 0.2,
                },
              ].map((card, i) => (
                <SlideIn key={i} from={card.from} delay={card.delay}>
                  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-transparent hover:border-gold/20 transition-all duration-300 flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                      {card.icon}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-gold text-sm mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  </div>
                </SlideIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SEÇÃO 7 — PASSO A PASSO
        ═══════════════════════════════════════════ */}
        <section className="bg-white py-16 px-5">
          <div className="max-w-5xl mx-auto">
            <SlideIn from="up">
              <div className="text-center mb-12">
                <SectionLabel>Como Funciona</SectionLabel>
                <h2 className="font-heading font-semibold text-dark text-2xl md:text-3xl">
                  Comprar Areia Nunca Foi Tão Simples
                </h2>
                <GoldDivider />
              </div>
            </SlideIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Connector line (desktop only) */}
              <div className="hidden md:block absolute top-14 left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)] h-px bg-gold/25" />

              {[
                {
                  step: "01",
                  icon: <Phone size={36} className="text-gold" />,
                  title: "Chame no WhatsApp",
                  body: "Manda uma mensagem informando o tipo de areia, quantidade e endereço de entrega.",
                  delay: 0,
                },
                {
                  step: "02",
                  icon: <MessageCircle size={36} className="text-gold" />,
                  title: "Receba o Orçamento",
                  body: "Em minutos você recebe o valor, prazo e condições de pagamento. Transparência total.",
                  delay: 0.12,
                },
                {
                  step: "03",
                  icon: <Truck size={36} className="text-gold" />,
                  title: "Areia na Sua Obra",
                  body: "Confirmado o pedido, nossa frota sai direto do depósito para o seu canteiro.",
                  delay: 0.24,
                },
              ].map((s, i) => (
                <FadeUp key={i} delay={s.delay}>
                  <div className="flex flex-col items-center text-center relative">
                    <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gold/10 border-2 border-gold/25 flex flex-col items-center justify-center mb-5 relative z-10 bg-white">
                      {s.icon}
                      <span className="text-gold font-heading font-bold text-xs mt-1 tracking-widest">
                        {s.step}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-dark text-lg mb-3">
                      {s.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                      {s.body}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.35}>
              <div className="text-center mt-12">
                <CTAButton href={WA_LINK} large fullMobile>
                  <MessageCircle size={20} />
                  <span className="sm:hidden">Fazer Orçamento Agora</span>
                  <span className="hidden sm:inline">Fazer Orçamento Agora — Chamar no WhatsApp</span>
                </CTAButton>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SEÇÃO 8 — LOCALIZAÇÃO + MAPA
        ═══════════════════════════════════════════ */}
        <MapSection />

        {/* ═══════════════════════════════════════════
            SEÇÃO 9 — FAQ
        ═══════════════════════════════════════════ */}
        <section id="faq" className="bg-gray-50 py-16 px-5">
          <div className="max-w-3xl mx-auto">
            <SlideIn from="left">
              <div className="text-center mb-10">
                <SectionLabel>Dúvidas Frequentes</SectionLabel>
                <h2 className="font-heading font-semibold text-dark text-2xl md:text-3xl">
                  Dúvidas? Respondemos Aqui
                </h2>
                <GoldDivider />
              </div>
            </SlideIn>

            <FadeUp delay={0.1}>
              <FAQAccordion />
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="text-center mt-10">
                <p className="text-gray-400 mb-4 text-sm">
                  Ainda tem dúvida? Fala direto com a gente.
                </p>
                <CTAButton href={WA_LINK}>
                  <MessageCircle size={18} />
                  Perguntar pelo WhatsApp
                </CTAButton>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SEÇÃO 10 — CTA FINAL
        ═══════════════════════════════════════════ */}
        <section
          className="relative bg-black bg-cover bg-center py-16 md:py-28 px-5 overflow-hidden"
          style={{ backgroundImage: "url('/images/hero-desktop.png')" }}
        >
          <div className="absolute inset-0 bg-black/75" />

          <FadeUp>
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-7">
                <ShieldLogo size={75} />
              </div>

              <p className="text-gold font-bold tracking-widest text-xs uppercase mb-3">
                Última Chamada
              </p>
              <h2 className="font-heading font-semibold text-white text-3xl md:text-4xl mb-4 leading-tight">
                Sua Obra Não Pode Esperar —{" "}
                <span className="text-gold">Peça Agora Mesmo</span>
              </h2>
              <p className="text-white/80 text-lg mb-3 max-w-xl mx-auto">
                Areia fina e média/grossa com preço direto do Porto. Entrega
                rápida em Uberaba e região.
              </p>
              <p className="text-white/60 text-sm mb-10">
                Orçamento grátis em minutos • Frete grátis a partir de 6m³ •
                PIX, débito e crédito sob consulta
              </p>

              <CTAButton href={WA_LINK} large fullMobile>
                <MessageCircle size={22} />
                <span className="sm:hidden">Pedir Orçamento Grátis</span>
                <span className="hidden sm:inline">Pedir Orçamento Grátis pelo WhatsApp</span>
              </CTAButton>

              {/* Stars below CTA */}
              <div className="mt-8 flex items-center justify-center gap-2 text-white/60 text-sm">
                <span className="text-gold text-xl">★★★★★</span>
                <span>Mais de 800 clientes satisfeitos em Uberaba</span>
              </div>
            </div>
          </FadeUp>
        </section>

        {/* ═══════════════════════════════════════════
            RODAPÉ
        ═══════════════════════════════════════════ */}
        <footer className="bg-black py-10 px-5">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white/60 text-sm pb-8 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <ShieldLogo size={34} />
                  <span className="text-gold font-bold font-heading text-base">
                    LV Mineração
                  </span>
                </div>
                <p className="leading-relaxed text-xs">
                  Extração e venda de areia com licenciamento ambiental regular.
                  Uberaba/MG.
                </p>
                <div className="mt-4 flex gap-1">
                  <span className="text-gold text-base">★★★★★</span>
                  <span className="text-white/40 text-xs self-center ml-1">
                    5.0 / 800+ clientes
                  </span>
                </div>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3 text-sm">
                  Endereço do Depósito
                </h4>
                <address className="not-italic leading-relaxed text-xs">
                  Rua Ricardo Leite Barbosa, nº 150
                  <br />
                  Recreio dos Bandeirantes
                  <br />
                  Uberaba / MG — 38040-710
                </address>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3 text-sm">
                  Contato
                </h4>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-gold transition-colors text-xs mb-3"
                >
                  <MessageCircle size={14} className="text-gold shrink-0" />
                  (34) 99763-0219 — WhatsApp
                </a>
                <p className="text-white/40 text-xs">
                  Segunda a Sábado — 07h00 às 17h00
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["PIX", "Débito", "Crédito*"].map((p) => (
                    <span
                      key={p}
                      className="text-xs border border-white/15 text-white/50 px-2.5 py-1 rounded"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="pt-6 text-center text-white/25 text-xs">
              © {new Date().getFullYear()} LV Mineração — Todos os direitos
              reservados. *Crédito sob consulta.
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

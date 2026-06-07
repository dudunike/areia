import SlideIn from "./SlideIn";
import FadeUp from "./FadeUp";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

const WA_LINK =
  "https://api.whatsapp.com/send/?phone=5534997630219&text=Ol%C3%A1%21+Vi+o+perfil+de+voc%C3%AAs+no+Instagram+e+tenho+interesse+em+comprar+areia.+Podem+me+ajudar+com+um+or%C3%A7amento%3F";

const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.0!2d-47.9380206!3d-19.7878344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94badaa6e8270a05%3A0xd2d5ea6a1f863cbb!2sR.%20Ricardo%20Leite%20Barbosa%2C%20150%20-%20Recreio%20dos%20Bandeirantes%2C%20Uberaba%20-%20MG%2C%2038040-710!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr";

const MAPS_LINK =
  "https://www.google.com/maps/place/R.+Ricardo+Leite+Barbosa,+150+-+Recreio+dos+Bandeirantes,+Uberaba+-+MG,+38040-710";

export default function MapSection() {
  return (
    <section id="localizacao" className="bg-white py-16 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <SlideIn from="left">
          <div className="mb-10">
            <p className="text-gold font-bold tracking-widest text-xs uppercase mb-2">
              Onde Estamos
            </p>
            <h2 className="font-heading font-semibold text-dark text-2xl md:text-3xl mb-2">
              Depósito Próprio em Uberaba — Venha Nos Visitar
            </h2>
            <p className="text-gray-500 max-w-xl">
              Estocamos e distribuímos areia direto do depósito em Uberaba. Sem
              intermediários, frota própria, entrega na hora certa.
            </p>
          </div>
        </SlideIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Map embed */}
          <FadeUp delay={0.1} className="lg:col-span-3">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gray-100">
              {/* Gold accent top bar */}
              <div className="h-1.5 bg-gold w-full" />
              <iframe
                src={MAPS_EMBED}
                width="100%"
                height="300"
                className="sm:!h-[380px] lg:!h-[420px]"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização do Depósito LV Mineração — Uberaba MG"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <MapPin size={12} className="text-gold" />
                <span>Depósito LV Mineração</span>
              </div>
            </div>
          </FadeUp>

          {/* Info card */}
          <FadeUp delay={0.2} className="lg:col-span-2">
            <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100 h-full">
              {/* Address */}
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm mb-1">
                    Endereço do Depósito
                  </p>
                  <address className="not-italic text-gray-600 text-sm leading-relaxed">
                    Rua Ricardo Leite Barbosa, nº 150
                    <br />
                    Bairro Recreio dos Bandeirantes
                    <br />
                    <strong className="text-dark">Uberaba / MG — 38040-710</strong>
                  </address>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm mb-1">
                    Horário de Atendimento
                  </p>
                  <p className="text-gray-600 text-sm">
                    Segunda a Sábado
                    <br />
                    <strong className="text-dark">07h00 às 17h00</strong>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm mb-1">
                    WhatsApp / Telefone
                  </p>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold font-bold text-sm hover:underline"
                  >
                    (34) 99763-0219
                  </a>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col gap-3">
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border-2 border-gold text-gold font-bold text-sm uppercase rounded py-3 hover:bg-gold hover:text-white transition-all duration-200"
                >
                  <Navigation size={16} />
                  Abrir no Google Maps
                </a>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-cta text-white font-bold text-sm uppercase rounded py-3 hover:opacity-90 transition-opacity"
                >
                  Pedir Orçamento pelo WhatsApp
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

import FadeUp from "./FadeUp";
import SlideIn from "./SlideIn";

const reviews = [
  {
    name: "João S.",
    role: "Engenheiro Civil",
    location: "Uberaba/MG",
    text: "Solicitei 12m³ de areia média para uma obra de 200m² e a entrega foi no mesmo dia. Material de excelente qualidade, granulometria perfeita. Já indiquei para outros construtores da região.",
  },
  {
    name: "Marcos O.",
    role: "Pedreiro Autônomo",
    location: "Uberaba/MG",
    text: "Melhor custo-benefício de Uberaba. Preço justo, areia limpa e sem impurezas. Compro há mais de 2 anos e nunca tive nenhum problema. Entrega sempre no prazo combinado.",
  },
  {
    name: "Ana Paula C.",
    role: "Construtora APC",
    location: "Uberaba/MG",
    text: "Precisei de 20m³ de areia fina com urgência. Mandei mensagem às 8h e o caminhão estava na obra às 11h. Atendimento impecável, material top e preço que não encontro igual em Uberaba.",
  },
  {
    name: "Roberto S.",
    role: "Mestre de Obras",
    location: "Uberaba/MG",
    text: "Fiz orçamento com 3 empresas diferentes e a LV foi a mais barata sem abrir mão de qualidade. A areia vem limpa, na quantidade certa e entregue com pontualidade. Recomendo demais!",
  },
];

function Stars() {
  return (
    <span className="text-gold text-xl leading-none" aria-label="5 estrelas">
      ★★★★★
    </span>
  );
}

export default function Reviews() {
  return (
    <section className="bg-white py-16 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <SlideIn from="left">
          <div className="text-center mb-12">
            <p className="text-gold font-bold tracking-widest text-xs uppercase mb-2">
              Avaliações dos Clientes
            </p>
            <h2 className="font-heading font-semibold text-dark text-2xl md:text-3xl mb-3">
              O Que Quem Comprou Tem a Dizer
            </h2>
            <Stars />
            <p className="text-gray-400 text-sm mt-2">
              Nota 5.0 — mais de 800 obras atendidas em Uberaba e região
            </p>
          </div>
        </SlideIn>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="relative bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all duration-300 h-full flex flex-col">

                {/* Stars */}
                <Stars />

                {/* Review text — sem aspas */}
                <p className="mt-3 mb-6 text-dark text-sm leading-relaxed flex-1">
                  {r.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-semibold text-dark text-sm leading-tight">
                      {r.name}
                    </p>
                    <p className="text-gray-400 text-xs">
                      {r.role} &bull; {r.location}
                    </p>
                  </div>
                  {/* Verified badge */}
                  <div className="ml-auto">
                    <span className="text-xs bg-green-50 text-green-600 border border-green-200 px-2 py-0.5 rounded-full font-medium">
                      ✓ Verificado
                    </span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Stats bar */}
        <FadeUp delay={0.4}>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gold/8 rounded-2xl py-5 px-4 sm:px-6 border border-gold/20">
            {[
              { value: "800+", label: "Obras atendidas" },
              { value: "5.0", label: "Nota média" },
              { value: "98%", label: "Recomendam" },
              { value: "1 dia", label: "Prazo de entrega" },
            ].map((stat) => (
              <div key={stat.label} className="text-center py-1">
                <p className="font-heading font-bold text-gold text-2xl leading-none">
                  {stat.value}
                </p>
                <p className="text-dark/70 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

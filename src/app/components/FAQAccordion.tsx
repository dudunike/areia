"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Qual o preço do metro de areia?",
    a: "Os preços variam conforme o tipo de areia, quantidade e local de entrega. Entre em contato pelo WhatsApp para receber um orçamento personalizado e sem compromisso — respondemos em minutos.",
  },
  {
    q: "Vocês entregam caminhão fechado de areia?",
    a: "Sim! Realizamos entregas de caminhão fechado (caçamba) para atender obras de todos os portes, direto do nosso porto ou do depósito próprio em Uberaba.",
  },
  {
    q: "Qual a diferença entre areia fina e média?",
    a: "A areia fina tem granulometria menor, ideal para rebocos, massa de assentamento e acabamentos lisos. A areia média/grossa tem grãos maiores, indicada para concreto, contrapiso, fundações e lajes.",
  },
  {
    q: "Quais formas de pagamento vocês aceitam?",
    a: "Aceitamos PIX, cartão de débito e cartão de crédito sob consulta. Entre em contato para verificar as condições de parcelamento disponíveis.",
  },
  {
    q: "Qual o prazo de entrega?",
    a: "O prazo varia conforme disponibilidade e localização. Geralmente realizamos entregas em Uberaba no mesmo dia ou no dia seguinte ao pedido confirmado.",
  },
  {
    q: "Tem quantidade mínima para pedido?",
    a: "Sim, a quantidade mínima para entrega é de 1m³. O frete é grátis para pedidos a partir de 6m³ dentro de Uberaba.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="border border-gray-200 rounded-lg overflow-hidden"
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-dark hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
            aria-expanded={open === i}
          >
            <span className="pr-4">{faq.q}</span>
            <span className="text-gold shrink-0">
              {open === i ? <Minus size={20} /> : <Plus size={20} />}
            </span>
          </button>
          {open === i && (
            <div className="px-6 pb-5 pt-1 text-gray-600 leading-relaxed border-t border-gray-100">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import { Montserrat, Nunito_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "LV Mineração – Areia Fina, Média e Grossa | Uberaba MG",
  description:
    "Compre areia fina, média e grossa direto de quem produz. Entrega rápida em Uberaba e região. Frete grátis a partir de 6m³. Orçamento grátis pelo WhatsApp!",
  keywords:
    "areia fina, areia média, areia grossa, mineração, Uberaba MG, LV Mineração, L&V Areal, areia para construção, areia porto",
  openGraph: {
    title: "LV Mineração – Areia Direto do Porto | Uberaba MG",
    description:
      "Areia fina, média e grossa com preço direto da produção. Frete grátis a partir de 6m³ em Uberaba.",
    type: "website",
    locale: "pt_BR",
    siteName: "LV Mineração",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "LV Mineração",
  alternateName: "L&V Areal",
  description:
    "Extração e venda de areia fina, média e grossa direto do porto para obras em Uberaba MG",
  telephone: "+55-34-99763-0219",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Ricardo Leite Barbosa, nº 150",
    addressLocality: "Uberaba",
    addressRegion: "MG",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "17:00",
    },
  ],
  priceRange: "$$",
  hasMap: "https://maps.google.com/?q=Rua+Ricardo+Leite+Barbosa+150+Uberaba+MG",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${nunitoSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

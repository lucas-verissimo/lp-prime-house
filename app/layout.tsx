import type { Metadata } from "next";
import { Playfair_Display, Lato, Cinzel } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel-font",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prime House - Steakhouse & Pub",
  description:
    "Excelência em carnes nobres e o melhor ambiente da cidade. Cortes selecionados, chopp artesanal e ambiente sofisticado em Contagem, MG.",
  keywords: [
    "steakhouse",
    "pub",
    "carnes nobres",
    "chopp",
    "Contagem",
    "Prime House",
  ],
  openGraph: {
    title: "Prime House - Steakhouse & Pub",
    description:
      "A régua do Happy Hour subiu. Carnes no ponto e chopp impecável.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        {/* Material Icons */}
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
        {/* Material Symbols Outlined */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        {/* Font Awesome */}
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
          rel="stylesheet"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${playfairDisplay.variable} ${lato.variable} ${cinzel.variable} font-body bg-background-dark text-gray-200 antialiased selection:bg-primary selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}

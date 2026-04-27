import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL('https://desevillaacastellon.me'),
  title: "De Sevilla a Castellón | Actualidad e historia del CD Castellón",
  description:
    "Proyecto editorial independiente sobre el Club Deportivo Castellón: actualidad, historia, análisis, Castalia y mirada albinegra desde Sevilla.",
  keywords: [
    "CD Castellón",
    "Club Deportivo Castellón",
    "fútbol Castellón",
    "albinegro",
    "Castalia",
    "noticias Castellón",
    "proyecto editorial independiente",
  ],
  authors: [{ name: "Jordan Garcia Rey" }],
  creator: "Jordan Garcia Rey",
  openGraph: {
    title: "De Sevilla a Castellón | Actualidad e historia del CD Castellón",
    description:
      "Proyecto editorial independiente sobre el Club Deportivo Castellón: actualidad, historia, análisis, Castalia y mirada albinegra desde Sevilla.",
    url: "https://desevillaacastellon.me",
    siteName: "De Sevilla a Castellón",
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "De Sevilla a Castellón - Proyecto editorial sobre el CD Castellón",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "De Sevilla a Castellón | Actualidad e historia del CD Castellón",
    description:
      "Proyecto editorial independiente sobre el Club Deportivo Castellón.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/LOGO-JOSECA-SIN-FONDO.png", type: "image/png" },
    ],
    apple: [
      { url: "/LOGO-JOSECA-SIN-FONDO.png", type: "image/png" },
    ],
    shortcut: "/LOGO-JOSECA-SIN-FONDO.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

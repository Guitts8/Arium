import "./globals.css";
import type { Metadata } from "next";
import { GlobalBackground } from "@/components/layout/GlobalBackground";

const siteName = "Arium";
const title = "Arium — Arquitetura Tecnológica Residencial";
const description =
  "Engenharia tecnológica residencial de alto padrão. Projeto executivo, integração de sistemas e implantação estruturada.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: siteName,
  metadataBase: new URL("https://arium.com.br"), // <- troque pelo seu domínio real

  openGraph: {
    title,
    description,
    type: "website",
    siteName,
    locale: "pt_BR",
    url: "https://arium.com.br", // <- troque pelo seu domínio real
    images: [
      {
        url: "/og.png", // coloque um og.png em /public
        width: 1200,
        height: 630,
        alt: `${siteName} — Arquitetura Tecnológica Residencial`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png", // opcional se você tiver
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>
        <GlobalBackground />
        {children}
      </body>
    </html>
  );
}

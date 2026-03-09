import type { Metadata } from "next";

export const siteSeo: Metadata = {
  title: "Domum Tech — Arquitetura Tecnológica Residencial",
  description:
    "Engenharia tecnológica exclusiva de alto padrão: projeto executivo, integração de sistemas, segurança avançada e implantação estruturada de casa inteligente.",
  metadataBase: new URL("https://domumtech.com"), // ajuste depois
  openGraph: {
    title: "Domum Tech",
    description:
      "Arquitetura tecnológica residencial de alto padrão, com precisão, método e integração total.",
    type: "website",
  },
};

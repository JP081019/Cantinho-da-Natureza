import { venue } from "./venue.ts";

export const canonical = venue.url + "/";
export const seoTitle =
  "Espaço para Eventos em Santo Amaro | Cantinho da Natureza";
export const seoDescription =
  "Espaço para casamentos ao ar livre, ensaios e celebrações em Santo Amaro da Imperatriz, SC. Veja os ambientes e combine uma visita pelo WhatsApp.";
export const socialImage = new URL(
  "/images/galeria/noiva-carro-classico.jpeg",
  canonical,
).href;
export const socialImageCaption =
  "Noiva ao lado de um carro clássico no Cantinho da Natureza";

export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": canonical + "#site",
      url: canonical,
      name: venue.name,
      inLanguage: "pt-BR",
      about: { "@id": canonical + "#espaco" },
    },
    {
      "@type": "EventVenue",
      "@id": canonical + "#espaco",
      name: venue.name,
      description: seoDescription,
      url: canonical,
      telephone: venue.phone,
      image: [
        socialImage,
        new URL("/images/galeria/espaco-lounge-lago.jpeg", canonical).href,
      ],
      logo: new URL(venue.logo, canonical).href,
      hasMap: venue.maps,
      sameAs: [venue.instagram, venue.facebook],
      address: {
        "@type": "PostalAddress",
        streetAddress: venue.street,
        addressLocality: venue.city,
        addressRegion: venue.state,
        postalCode: venue.postalCode,
        addressCountry: "BR",
      },
    },
  ],
};

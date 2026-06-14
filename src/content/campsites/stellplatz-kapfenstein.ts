import type { CampsiteConfig } from "../types";

/**
 * Stellplatz Kapfenstein — honest, source-grounded config (caged build).
 * Quelle: stellplatz-kapfenstein.at (raw/digest). Sehr kleiner Selbstbedienungs-
 * Wohnmobilstellplatz (3 Plätze à 5×12 m) im Steirischen Vulkanland, betrieben von
 * Carwash Kapfenstein (Inh. Christian Hödl-Sundl). Bildlage: nur EIN echtes Foto
 * (Luftaufnahme über Kapfenstein aus dem eigenen Promo-Video) + Wortmarke; alle
 * übrigen Dateien sind Logos/Text-Banner bzw. Fremd-Verzeichnis-Grafiken. Daher
 * Hero = die Luftaufnahme, Logo = die Wortmarke, alle bild-abhängigen Sektionen
 * (pillars / camping.features / galerie) bleiben bewusst leer (Template blendet sie
 * sauber aus). Empfehlung: Tier 1b Foto-Enrichment für echte Platz-Fotos.
 */
const IMG = "/campsites/stellplatz-kapfenstein";

const stellplatzKapfenstein: CampsiteConfig = {
  name: "Stellplatz Kapfenstein",
  shortName: "Kapfenstein",
  slug: "stellplatz-kapfenstein",
  ort: "Kapfenstein",
  region: "Steirisches Vulkanland",
  brandKind: "Wohnmobilstellplatz",
  regionLong: "Steirisches Vulkanland · Südoststeiermark · Österreich",

  heroVariant: "center",

  claim: "Dein Wohnmobil-Stopp im Steirischen Vulkanland",
  claimEmphasis: "im Steirischen Vulkanland",
  emailDetail: "die Möglichkeit, den Stellplatz rund um die Uhr selbst zu aktivieren",
  intro:
    "Eben und unkompliziert: Auf drei großzügigen Plätzen zu je 5 × 12 Metern stellst du dein Wohnmobil mitten im Steirischen Vulkanland ab — aktiviert wird rund um die Uhr per Automat im hauseigenen 24/7-Shop.",

  logo: { src: `${IMG}/logo.png`, alt: "Stellplatz Kapfenstein Logo" },

  statement: {
    text: "Strom, Wasser, WC und WLAN sind da — abgerechnet wird einfach am Automaten, wann immer du ankommst.",
    emphasis: "wann immer du ankommst",
  },

  // Kein Bestand an 3 ehrlich bebilderbaren Foto-Pillars (nur ein echtes Foto vorhanden)
  // → leer, das BrandStatement blendet sich aus.
  pillars: [],

  usps: [
    "Drei Plätze à 5 × 12 m",
    "Strom & Wasser am Platz",
    "WC-Anlage & gratis WLAN",
    "24/7-Shop am Gelände",
    "SB-Waschanlage vor Ort",
    "Nur € 20 pro Tag",
  ],

  trust: {
    heading: "Anhalten, wo das Vulkanland beginnt",
    headingEmphasis: "das Vulkanland",
    intro:
      "Mitten im Steirischen Vulkanland und fußläufig zu Gastronomie, Geschäften und Arzt: Hier hältst du günstig und unkompliziert — Schloss Kapfenstein, die Riegersburg und die Schokoladenmanufaktur Zotter liegen gleich um die Ecke.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero.webp`, alt: "Luftaufnahme über Kapfenstein im Steirischen Vulkanland mit Schloss Kapfenstein am Hügel" },
  },

  // Bild-arm: keine ehrlich bebilderbaren Feature-Karten übrig → Sektion blendet sich aus.
  camping: {
    heading: "Alles Nötige direkt am Platz",
    intro:
      "Strom, Wasser, eine WC-Anlage und gratis WLAN gehören dazu — versorgen kannst du dich rund um die Uhr im 24/7-Shop mit Getränken, Snacks und allem für den täglichen Bedarf.",
    features: [],
  },

  anreise: {
    heading: "Von der A2 ins Vulkanland",
    modes: [
      {
        title: "Mit dem Wohnmobil",
        text: "Über die A2 Süd-Autobahn bis zur Abfahrt Ilz/Fürstenfeld, dann rund 25 Minuten Richtung Süden nach Kapfenstein — Adresse: Kapfenstein 175.",
      },
      {
        title: "Vor Ort",
        text: "Gastronomie, Geschäfte, ein Arzt und öffentliche Verkehrsmittel erreichst du fußläufig; Tankstellen und Werkstätten liegen im Umkreis von zehn Kilometern.",
      },
    ],
  },

  // Kein Bestand an 4 verwendbaren, ungenutzten Fotos → Galerie bleibt leer (blendet sich aus).
  galerie: {
    heading: "Eindrücke aus dem Vulkanland",
    headingEmphasis: "Vulkanland",
    intro: "Ein erster Blick über Kapfenstein und das Steirische Vulkanland rundherum.",
    tag: "Steirisches Vulkanland",
    images: [],
  },

  booking: {
    heading: "Reservier dir deinen Platz in Kapfenstein",
    headingEmphasis: "deinen Platz",
    intro:
      "Sag uns einfach Zeitraum und Personenzahl — wir bestätigen dir deinen Platz persönlich. Aktiviert wird dann direkt vor Ort am Automaten im Shop.",
    pricesArePlaceholder: false,
    priceNote:
      "Stellplatz pro Tag · Aktivierung rund um die Uhr per Automat im 24/7-Shop · Strom, Wasser, WC & WLAN inklusive.",
    highlight: {
      title: "Rund um die Uhr",
      text: "Anreise jederzeit — den Stellplatz aktivierst du selbst am Automaten im 24/7-Shop.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz pro Tag", perNight: 20 },
    ],
  },

  kontakt: {
    tel: "+43 676 9515153",
    telHref: "tel:+436769515153",
    mail: "kontakt@stellplatz-kapfenstein.at",
    adresse: "Kapfenstein 175 · 8353 Kapfenstein · Österreich",
    coords: { lat: 46.881734, lng: 15.973671 },
  },

  languages: ["DE"],

  nav: [
    { label: "Der Platz", href: "#top" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise & Anfrage", href: "#booking" },
  ],
};

export default stellplatzKapfenstein;

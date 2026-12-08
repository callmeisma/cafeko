/**
 * All copy for the home page, in English ("/") and Spanish ("/es").
 * Both languages render the exact same layout; only these strings change.
 * Brand story, mission, vision, pillars, audience, values and promise come from
 * the CAFÉKO brand manual (2025), adapted for customers.
 */
import { useLang, type Lang } from "../i18n";

type Card = { title: string; text: string };
/** Multi-line heading; the line at `accent` is drawn in the accent color. */
type Heading = { lines: string[]; accent: number };

const EN = {
  nav: { menu: "Menu", iceCream: "Ice Cream", story: "Our Story", visit: "Visit", home: "CAFÉKO home" },

  hero: {
    badge: "Coffee • Matcha • Real Fruit Ice Cream",
    title: { lines: ["Your new", "happy", "place."], accent: 1 } as Heading,
    intro:
      "Coffee, matcha, smoothies, bakery treats and our signature New Zealand Real Fruit Ice Cream, all inside EKO Padel & Pickle at Dolphin Mall.",
    ctaMenu: "Explore the Menu →",
    ctaVisit: "Come Visit Us",
    imageAlt: "Mango Real Fruit Ice Cream swirl in a CAFÉKO cup",
    yum: "YUM!",
    vibes: ["Made with", "good vibes ♥"],
    badges: [
      ["🍓", "Real ingredients"],
      ["⚡", "Good energy"],
      ["☕", "Made to order"],
      ["♥", "Made with love"],
    ],
  },

  about: {
    eyebrow: "More than coffee",
    title: { lines: ["Good food.", "Good people.", "Good energy."], accent: 2 } as Heading,
    paragraphs: [
      "CAFÉKO was born with a clear idea: to be the heart of EKO Padel & Pickle, a social, healthy and vibrant club. Not just a place to grab food and drinks, but a natural extension of the club itself.",
      "We wanted a space where the energy of padel meets the calm of a good coffee: a place that invites you to stay, hang out and recharge.",
      "Come before your game, after your match, or just because you're craving something good.",
    ],
  },

  menuPreview: {
    eyebrow: "Pick your favorite",
    title: { lines: ["What are you", "craving?"], accent: 1 } as Heading,
    fullMenu: "Full Menu",
    fullMenuSr: " with prices",
    categories: [
      {
        title: "Real Fruit Ice Cream",
        description: "Build your own or pick a signature cup like Berry Bliss.",
        alt: "Mango Real Fruit Ice Cream swirl in a CAFÉKO cup",
      },
      {
        title: "Coffee & Matcha",
        description: "Espresso, lattes, matcha, cold coffee & more.",
        alt: "Iced matcha latte in a CAFÉKO cup",
      },
      {
        title: "Bakery",
        description: "Something sweet for before, after or whenever.",
        alt: "Golden butter croissant",
      },
    ],
    allTitle: "Everything we serve",
    all: [
      { title: "Coffee & matcha", text: "Espresso, cortadito, cappuccino, latte, americano, iced lattes and matcha, with oat or almond milk and flavored syrups." },
      { title: "Real Fruit Ice Cream", text: "Build your own with strawberry, mango, pineapple, mixed berries, peach, banana, Oreo or Bon o Bon, or go signature: Berry Bliss, Tropical Twist, Golden Biscoff Swirl, Oreo Cookie Crush." },
      { title: "Smoothies & milkshakes", text: "16 oz smoothies like Miami Sunrise, Pink Rally, Cocoa Pump and Blue Magic, and milkshakes like Golden Biscoff. Or build your own and add protein." },
      { title: "Bakery & food", text: "Breakfast sandwich, cachitos, tequeños, pan de bono and plain, chocolate or dulce de leche croissants." },
    ] as Card[],
  },

  iceCream: {
    badge: "Our Signature",
    title: { lines: ["Real", "fruit.", "Real good."], accent: 2 } as Heading,
    text: "Our New Zealand-style Real Fruit Ice Cream is blended fresh when you order it. Build your own, or try a signature cup like Berry Bliss, Tropical Twist or Golden Biscoff Swirl.",
    base: "Base of vanilla (regular or vegan) or frozen yogurt",
    pair: "Blended with your choice of…",
    fruits: ["Strawberry", "Mango", "Pineapple", "Mixed Berries", "Peach", "Banana", "Oreo", "Bon o Bon"],
    fruitsAlt: "The six fruits you can choose: strawberry, blueberry, pineapple, banana, peach and mango",
    posterAlt: "CAFÉKO sign: blueberry Real Fruit Ice Cream with sprinkles and a wafer roll",
    chips: ["Real fruit", "Made to order", "Vegan option", "No preservatives"],
    ctaFlavors: "See the Flavors →",
    ctaLearn: "What is Real Fruit Ice Cream?",
    imageAlt: "Three cups of CAFÉKO Real Fruit Ice Cream: mixed berry with sprinkles, mango and strawberry",
  },

  fuel: {
    title: { lines: ["Fuel", "your", "morning"], accent: -1 } as Heading,
    pill: "The CAFÉKO way",
    text: "A flaky croissant and a latte made to order: the breakfast that gets you on court, to work or through the day.",
    cta: "See coffee & bakery →",
    croissantAlt: "Golden butter croissant",
    bannerAlt: "Two croissants cut in half showing their flaky layers",
  },

  cold: {
    scribble: "Fresh • Natural • Made daily",
    title: { lines: ["Served", "cold"], accent: -1 } as Heading,
    text: "Iced matcha, iced lattes and iced americanos for warm Miami days. Smooth, refreshing and made when you order.",
    cta: "See all drinks →",
    imageAlt: "Iced matcha latte in a CAFÉKO cup, with the CAFÉKO mascot",
  },

  story: {
    eyebrow: "Why we exist",
    title: { lines: ["Mission &", "vision"], accent: 1 } as Heading,
    missionTitle: "Our mission",
    mission:
      "Be the social and energetic heart of EKO: a space where the club community can get together, recharge and enjoy healthy, delicious, high-quality food and drinks, in a warm, good-looking place that brings people together and makes everyone feel they belong.",
    visionTitle: "Our vision",
    vision:
      "Become an essential meeting point for the EKO community and part of its lifestyle, with our own identity and the goal of becoming a go-to café that blends health, style and community, beyond the walls of the club.",
  },

  pillars: {
    eyebrow: "What we stand on",
    title: "Our pillars",
    items: [
      {
        title: "Community & connection",
        text: "More than a coffee stop, CAFÉKO is where the community meets. The space, the vibe and the friendly service are made for staying a while, talking and feeling part of something special.",
      },
      {
        title: "Health & energy",
        text: "Every drink and bite is picked to nourish you, give you energy and fit an active lifestyle, whether or not you play.",
      },
      {
        title: "Quality you can count on",
        text: "Options for everyone, including people with food intolerances. Everybody deserves to enjoy a treat without worrying about it.",
      },
    ] as Card[],
  },

  audience: {
    eyebrow: "Who it's for",
    title: "Made for you",
    items: [
      { title: "Players & members", text: "Rehydrate, recover and hang out before, between or after your matches." },
      { title: "Families & friends", text: "A relaxed spot to get together and share good moments." },
      {
        title: "Remote workers & students",
        text: "A comfortable space with good vibes to work, study or hold an informal meeting, with an internet connection and energizing options.",
      },
      { title: "Healthy-lifestyle fans", text: "Nutritious, energizing and delicious food and drinks, whether or not you play." },
    ] as Card[],
  },

  values: {
    eyebrow: "What matters to us",
    title: "Our values",
    items: [
      { title: "Community", text: "An inclusive, welcoming place for everyone." },
      { title: "Love & warmth", text: "Every coffee, sandwich and cup of ice cream is made with care." },
      { title: "Quality", text: "Fresh, natural ingredients, starting with the real fruit in our ice cream." },
      { title: "Authenticity", text: "We reflect the club's values, genuinely." },
      { title: "Wellbeing", text: "A real commitment to health and energy, on and off the court." },
    ] as Card[],
  },

  promise: {
    eyebrow: "Our promise",
    text: "Your favorite place to recharge, connect and enjoy, on and off the court.",
  },

  visit: {
    eyebrow: "Come say hi",
    title: { lines: ["Visit", "CAFÉKO"], accent: 1 } as Heading,
    text: "Find us inside EKO Padel & Pickle at Dolphin Mall. You don't need to play to stop by: come for coffee, a treat, or your new favorite ice cream.",
    place: "EKO Padel & Pickle · Dolphin Mall",
    serves: "Coffee • Ice Cream • Bakery",
    imageAlt: "The CAFÉKO counter and seating area inside EKO Padel & Pickle",
  },

  faq: { eyebrow: "Good to know", title: "FAQ" },

  cta: { title: "See something you like?", button: "View Full Menu →" },

  footer: {
    tagline: "Good game. Good food.",
    blurb: "Coffee, matcha, smoothies, bakery and Real Fruit Ice Cream inside EKO Padel & Pickle at Dolphin Mall.",
    explore: "Explore",
    follow: "Follow",
    faq: "FAQ",
    realFruit: "Real Fruit Ice Cream",
    otherLang: "En español",
  },
};

export type HomeCopy = typeof EN;

const ES: HomeCopy = {
  nav: { menu: "Menú", iceCream: "Helado", story: "Nuestra historia", visit: "Visítanos", home: "Inicio de CAFÉKO" },

  hero: {
    badge: "Café • Matcha • Helado de fruta real",
    title: { lines: ["Tu nuevo", "lugar", "feliz."], accent: 1 },
    intro:
      "Café, matcha, smoothies, panadería y nuestro helado de fruta real estilo Nueva Zelanda, todo dentro de EKO Padel & Pickle en Dolphin Mall.",
    ctaMenu: "Ver el menú →",
    ctaVisit: "Ven a visitarnos",
    imageAlt: "Helado de fruta real de mango en un vaso de CAFÉKO",
    yum: "¡ÑAM!",
    vibes: ["Hecho con", "buena vibra ♥"],
    badges: [
      ["🍓", "Ingredientes reales"],
      ["⚡", "Buena energía"],
      ["☕", "Hecho al momento"],
      ["♥", "Hecho con amor"],
    ],
  },

  about: {
    eyebrow: "Más que café",
    title: { lines: ["Buena comida.", "Buena gente.", "Buena energía."], accent: 2 },
    paragraphs: [
      "CAFÉKO nace de una visión clara: ser el corazón de EKO Padel & Pickle, un club social, saludable y vibrante. No es solo un negocio de comida y bebida, sino la extensión natural de la filosofía del club.",
      "La idea era crear un espacio donde la energía del pádel se encontrara con la calma de un buen café: un lugar que te invite a quedarte, socializar y recargar energías.",
      "Ven antes de tu partido, después del juego o simplemente porque se te antoja algo rico.",
    ],
  },

  menuPreview: {
    eyebrow: "Elige tu favorito",
    title: { lines: ["¿Qué se te", "antoja?"], accent: 1 },
    fullMenu: "Menú completo",
    fullMenuSr: " con precios",
    categories: [
      {
        title: "Helado de fruta real",
        description: "Arma el tuyo o elige un vaso de autor como el Berry Bliss.",
        alt: "Helado de fruta real de mango en un vaso de CAFÉKO",
      },
      {
        title: "Café y matcha",
        description: "Espresso, lattes, matcha, café frío y más.",
        alt: "Matcha latte frío en un vaso de CAFÉKO",
      },
      {
        title: "Panadería",
        description: "Algo dulce para antes, después o cuando quieras.",
        alt: "Croissant dorado de mantequilla",
      },
    ],
    allTitle: "Todo lo que servimos",
    all: [
      { title: "Café y matcha", text: "Espresso, cortadito, cappuccino, latte, americano, lattes fríos y matcha, con leche de avena o almendra y siropes." },
      { title: "Helado de fruta real", text: "Arma el tuyo con fresa, mango, piña, frutos rojos, durazno, banana, Oreo o Bon o Bon, o elige uno de autor: Berry Bliss, Tropical Twist, Golden Biscoff Swirl, Oreo Cookie Crush." },
      { title: "Smoothies y milkshakes", text: "Smoothies de 16 oz como Miami Sunrise, Pink Rally, Cocoa Pump y Blue Magic, y milkshakes como el Golden Biscoff. O arma el tuyo y añade proteína." },
      { title: "Panadería y comida", text: "Sándwich de desayuno, cachitos, tequeños, pan de bono y croissants sencillos, de chocolate o de dulce de leche." },
    ],
  },

  iceCream: {
    badge: "Nuestra especialidad",
    title: { lines: ["Fruta", "real.", "Puro sabor."], accent: 2 },
    text: "Nuestro helado de fruta real estilo Nueva Zelanda se bate fresco en el momento en que lo pides. Arma el tuyo o prueba uno de autor como el Berry Bliss, el Tropical Twist o el Golden Biscoff Swirl.",
    base: "Base de vainilla (regular o vegana) o yogur helado",
    pair: "Batido con lo que elijas…",
    fruits: ["Fresa", "Mango", "Piña", "Frutos rojos", "Durazno", "Banana", "Oreo", "Bon o Bon"],
    fruitsAlt: "Las seis frutas que puedes elegir: fresa, arándano, piña, banana, durazno y mango",
    posterAlt: "Cartel de CAFÉKO: helado de fruta real de arándano con chispas y un barquillo",
    chips: ["Fruta real", "Hecho al momento", "Opción vegana", "Sin conservantes"],
    ctaFlavors: "Ver sabores →",
    ctaLearn: "¿Qué es el helado de fruta real?",
    imageAlt: "Tres vasos de helado de fruta real de CAFÉKO: frutos rojos con chispas, mango y fresa",
  },

  fuel: {
    title: { lines: ["Empieza", "con", "energía"], accent: -1 },
    pill: "Al estilo CAFÉKO",
    text: "Un croissant hojaldrado y un latte hecho al momento: el desayuno que te lleva a la cancha, al trabajo o a donde vayas.",
    cta: "Ver café y panadería →",
    croissantAlt: "Croissant dorado de mantequilla",
    bannerAlt: "Dos croissants cortados por la mitad mostrando sus capas",
  },

  cold: {
    scribble: "Fresco • Natural • Hecho cada día",
    title: { lines: ["Bien", "frío"], accent: -1 },
    text: "Matcha frío, iced latte e iced americano para los días de calor en Miami. Suave, refrescante y hecho al momento.",
    cta: "Ver todas las bebidas →",
    imageAlt: "Matcha latte frío en un vaso de CAFÉKO, con la mascota de CAFÉKO",
  },

  story: {
    eyebrow: "Por qué existimos",
    title: { lines: ["Misión y", "visión"], accent: 1 },
    missionTitle: "Misión",
    mission:
      "Ser el corazón social y energético de EKO: un espacio donde la comunidad del club pueda reunirse, recargar energías y disfrutar de comida y bebida saludable, deliciosa y de alta calidad, en un ambiente acogedor que fomenta la conexión y el sentido de pertenencia.",
    visionTitle: "Visión",
    vision:
      "Ser reconocidos como un punto de encuentro esencial para la comunidad de EKO y un símbolo de su estilo de vida, con identidad propia y el potencial de convertirnos en un referente de cafeterías que combinan salud, estilo y comunidad, más allá del club.",
  },

  pillars: {
    eyebrow: "Pilares de la marca",
    title: "Lo que nos mueve",
    items: [
      {
        title: "Comunidad y conexión",
        text: "Más que un simple café, CAFÉKO es el punto de encuentro de la comunidad. El lugar, su ambiente acogedor y el servicio amigable te invitan a quedarte, conversar y sentirte parte de algo especial.",
      },
      {
        title: "Salud y energía",
        text: "Cada bebida y cada bocado está pensado para nutrir el cuerpo, darte energía y acompañar un estilo de vida activo, seas deportista o no.",
      },
      {
        title: "Calidad y constancia",
        text: "Opciones para todos, incluidas las personas con intolerancias. Porque todo el mundo merece disfrutar un postre sin preocupaciones.",
      },
    ],
  },

  audience: {
    eyebrow: "Para quién",
    title: "Hecho para ti",
    items: [
      { title: "Jugadores y socios", text: "Para rehidratarte, recuperarte y socializar antes, durante o después de tus partidos." },
      { title: "Familias y amigos", text: "Un lugar ideal para reunirse, relajarse y compartir buenos momentos." },
      {
        title: "Profesionales y estudiantes",
        text: "Un espacio cómodo y con buen ambiente para trabajar, estudiar o tener reuniones informales, con conexión a internet y opciones con energía.",
      },
      { title: "Amantes de la vida sana", text: "Comida y bebida nutritiva, energética y deliciosa, practiques deporte o no." },
    ],
  },

  values: {
    eyebrow: "Valores de la marca",
    title: "Nuestros valores",
    items: [
      { title: "Comunidad", text: "Un ambiente inclusivo y acogedor para todos." },
      { title: "Amor y calidez", text: "Cada comida y cada bebida se prepara con cariño y dedicación." },
      { title: "Calidad", text: "Ingredientes frescos y naturales, empezando por la fruta real de nuestro helado." },
      { title: "Autenticidad", text: "Reflejamos los valores del club de manera genuina." },
      { title: "Bienestar integral", text: "Un compromiso con la salud y la energía, dentro y fuera de la cancha." },
    ],
  },

  promise: {
    eyebrow: "Nuestra promesa",
    text: "Ser tu espacio favorito para energizarte, conectar y disfrutar, dentro y fuera de la cancha.",
  },

  visit: {
    eyebrow: "Ven a saludarnos",
    title: { lines: ["Visita", "CAFÉKO"], accent: 1 },
    text: "Estamos dentro de EKO Padel & Pickle en Dolphin Mall. No tienes que jugar para pasar: ven por un café, algo dulce o tu nuevo helado favorito.",
    place: "EKO Padel & Pickle · Dolphin Mall",
    serves: "Café • Helado • Panadería",
    imageAlt: "La barra y las mesas de CAFÉKO dentro de EKO Padel & Pickle",
  },

  faq: { eyebrow: "Bueno saberlo", title: "Preguntas frecuentes" },

  cta: { title: "¿Viste algo que te guste?", button: "Ver menú completo →" },

  footer: {
    tagline: "Buen juego. Buena comida.",
    blurb: "Café, matcha, smoothies, panadería y helado de fruta real dentro de EKO Padel & Pickle en Dolphin Mall.",
    explore: "Explora",
    follow: "Síguenos",
    faq: "Preguntas frecuentes",
    realFruit: "Helado de fruta real",
    otherLang: "In English",
  },
};

export const HOME_COPY: Record<Lang, HomeCopy> = { en: EN, es: ES };

/** Copy for the current language (from the URL). */
export function useCopy(): HomeCopy {
  return HOME_COPY[useLang()];
}

/**
 * FAQ copy. Rendered on the page AND emitted as FAQPage structured data,
 * so the two always match (Google requires the schema to mirror visible text).
 */
export type Faq = { q: string; a: string };

export const FAQ_EN: Faq[] = [
  {
    q: "Do I need to play padel or pickleball to visit CAFÉKO?",
    a: "No. CAFÉKO is open to everyone. Come before a match, after a match, or just for a coffee, a pastry or a cup of Real Fruit Ice Cream.",
  },
  {
    q: "Where is CAFÉKO?",
    a: "CAFÉKO is inside EKO Padel & Pickle at Dolphin Mall: 11401 NW 12th St, Miami, FL 33172. Call us at (786) 828-0181 or tap \"Get directions\" to open it in Google Maps.",
  },
  {
    q: "What are CAFÉKO's hours?",
    a: "We're open every day, 9 AM to 10 PM.",
  },
  {
    q: "Do you have matcha?",
    a: "Yes! Matcha is on the menu alongside our espresso drinks, lattes and iced coffee.",
  },
  {
    q: "Do you have protein smoothies?",
    a: "Yes. Our 16 oz smoothies include the Cocoa Pump (protein, banana, almond milk and cocoa), and you can add protein to any smoothie or milkshake. Other favorites: Miami Sunrise, Pink Rally and Blue Magic.",
  },
  {
    q: "What is New Zealand Real Fruit Ice Cream?",
    a: "It's a Kiwi classic: vanilla ice cream blended with real fruit right when you order, so every cup comes out fresh, thick and full of fruit flavor.",
  },
  {
    q: "Which flavors can I choose for the ice cream?",
    a: "Build your own with strawberry, mango, pineapple, mixed berries, peach, banana, Oreo or Bon o Bon, on a base of vanilla (regular or vegan) or frozen yogurt. Or pick a signature cup: Berry Bliss, Tropical Twist, Strawberry Bon o Bon, Strawberry Mango Bliss, Golden Biscoff Swirl or Oreo Cookie Crush.",
  },
  {
    q: "Do you have vegan ice cream?",
    a: "Yes. Pick the vegan vanilla base and blend it with any of our flavors.",
  },
  {
    q: "Can I work or study at CAFÉKO?",
    a: "Yes. There's plenty of seating, an internet connection and good coffee, which makes it an easy spot for working, studying or an informal meeting.",
  },
  {
    q: "Do you have options for food intolerances?",
    a: "We want everyone to enjoy a treat without worrying, so we keep options for people with food intolerances. Ask at the counter what's available today.",
  },
];

export const FAQ_ES: Faq[] = [
  {
    q: "¿Tengo que jugar pádel o pickleball para visitar CAFÉKO?",
    a: "No. CAFÉKO está abierto a todo el mundo. Ven antes o después de tu partido, o simplemente por un café, algo de panadería o un helado de fruta real.",
  },
  {
    q: "¿Dónde está CAFÉKO?",
    a: "CAFÉKO está dentro de EKO Padel & Pickle en Dolphin Mall: 11401 NW 12th St, Miami, FL 33172. Llámanos al (786) 828-0181 o pulsa \"Cómo llegar\" para abrirlo en Google Maps.",
  },
  {
    q: "¿Cuál es el horario de CAFÉKO?",
    a: "Abrimos todos los días, de 9 AM a 10 PM.",
  },
  {
    q: "¿Tienen matcha?",
    a: "¡Sí! Tenemos matcha, además de espresso, lattes y café frío.",
  },
  {
    q: "¿Tienen smoothies con proteína?",
    a: "Sí. Nuestros smoothies de 16 oz incluyen el Cocoa Pump (proteína, banana, leche de almendra y cacao), y puedes añadir proteína a cualquier smoothie o milkshake. Otros favoritos: Miami Sunrise, Pink Rally y Blue Magic.",
  },
  {
    q: "¿Qué es el helado de fruta real estilo Nueva Zelanda?",
    a: "Un clásico neozelandés: helado de vainilla batido con fruta de verdad en el momento en que lo pides. Cada vaso sale fresco, cremoso y lleno de sabor a fruta.",
  },
  {
    q: "¿Qué sabores puedo elegir para el helado?",
    a: "Arma el tuyo con fresa, mango, piña, frutos rojos, durazno, banana, Oreo o Bon o Bon, sobre una base de vainilla (regular o vegana) o yogur helado. O elige uno de autor: Berry Bliss, Tropical Twist, Strawberry Bon o Bon, Strawberry Mango Bliss, Golden Biscoff Swirl u Oreo Cookie Crush.",
  },
  {
    q: "¿Tienen helado vegano?",
    a: "Sí. Elige la base de vainilla vegana y combínala con cualquiera de nuestros sabores.",
  },
  {
    q: "¿Puedo trabajar o estudiar en CAFÉKO?",
    a: "Sí. Hay muchas mesas, conexión a internet y buen café: un lugar cómodo para trabajar, estudiar o tener una reunión informal.",
  },
  {
    q: "¿Tienen opciones para personas con intolerancias?",
    a: "Queremos que todos puedan disfrutar un postre sin preocupaciones, por eso tenemos opciones para personas con intolerancias. Pregunta en la barra qué hay disponible hoy.",
  },
];

/** Subset shown on /real-fruit-ice-cream: the ice cream and visiting questions. */
export const ICE_CREAM_FAQ = FAQ_EN.filter((f) => /ice cream|flavors|need to play|where|hours/i.test(f.q));

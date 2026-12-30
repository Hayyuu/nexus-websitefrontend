// Edit your business details here. Values in [brackets] are still placeholders.
export const site = {
  url: "https://example.com", // your real domain, no trailing slash
  name: "Nexus Burger",
  area: "Anfo Roundbout",
  phone: "+251977200020", // e.g. +2519XXXXXXXX
  hours: "Open Mo-Su 7:30 - 9:00",
  hoursSchema: "", // e.g. 'Mo-Su 10:00-22:00'
  tiktok: "@nexusburgerandcoffeee",
  photos: { hero: "", burgers: "", pizza: "", breakfast: "" }, // e.g. '/hero.webp' (put files in public/)
};

export const burgers = [
  // name, single, double, triple
  ["Classic Beef", "[ETB]", "[ETB]", "[ETB]"],
  ["Cheese Burger", "[ETB]", "[ETB]", "[ETB]"],
  ["[HOUSE SPECIAL]", "[ETB]", "[ETB]", "[ETB]"],
];
export const pizza = [
  ["Margherita", "[ETB]"],
  ["Beef Pizza", "[ETB]"],
  ["[PIZZA NAME]", "[ETB]"],
];
export const breakfast = [
  ["Full lahsa with tamis", "[ETB]"],
  ["Adani tea", "[ETB]"],
  ["[BREAKFAST ITEM]", "[ETB]"],
];

export const seo = {
  home: {
    path: "/",
    title: "Nexus Burger | Burgers in Addis Ababa",
    description:
      "Looking for the best burger in Addis? Try Nexus Burger: single, double or triple beef, plus pizza and Yemeni breakfast.",
  },
  menu: {
    path: "/menu.html",
    title: "Menu | Nexus Burger, Addis Ababa",
    description:
      "The Nexus Burger menu in Addis Ababa: beef burgers, pizza, lahsa with tamis and Adani tea.",
  },
};

export type MenuCategory =
  | "All"
  | "Signature Mains"
  | "Grills & Suya"
  | "Pepper Soup & Starters"
  | "Lounge Cocktails & Wine";

export type SpicePreference = "Classic Mild" | "Chef's Spiced" | "Extra Pepper";

export interface DishItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  price: number;
  description: string;
  image: string;
  badge?: string;
  prepNote?: string;
}

export const BUSINESS_INFO = {
  name: "Ray-yan Restaurant and Lounge",
  shortName: "RAY-YAN",
  tagline: "Restaurant & Lounge",
  address: "Legacy House, off Duro St, Onikolobo, Abeokuta 111102, Ogun State",
  plusCode: "48HM+9F Abeokuta",
  phoneDisplay: "0907 471 4813",
  whatsappNumber: "2349074714813",
  rating: "4.1",
  reviewCount: 17,
  services: ["Dine-in", "Takeaway", "No-contact delivery"],
  hours: "Open Daily · 11:00 AM – 2:00 AM",
  mapsQuery:
    "https://www.google.com/maps/search/?api=1&query=Ray-yan+Restaurant+and+Lounge+Legacy+House+Duro+St+Onikolobo+Abeokuta",
};

export const MENU_ITEMS: DishItem[] = [
  {
    id: "royal-smoky-jollof",
    name: "Ray-yan Royal Smoky Jollof & Peppered Chicken",
    category: "Signature Mains",
    price: 5500,
    description:
      "Firewood-kissed party jollof rice served with glazed quarter chicken, caramelized dodo, and house coleslaw.",
    image:
      "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
    badge: "House Classic",
    prepNote: "20 mins",
  },
  {
    id: "legacy-ofada-platter",
    name: "Legacy House Ofada & Designer Ayamase",
    category: "Signature Mains",
    price: 6200,
    description:
      "Aromatic unpolished Abeokuta Ofada rice paired with slow-simmered green bell pepper sauce, assorted meats, and boiled egg.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    badge: "Abeokuta Pride",
    prepNote: "15 mins",
  },
  {
    id: "charcoal-croaker",
    name: "Whole Charcoal-Grilled Croaker & Yam Fries",
    category: "Grills & Suya",
    price: 8500,
    description:
      "Fresh whole croaker marinated in herb-ginger reduction, flame-grilled to perfection with crispy yam chips and pepper dip.",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
    badge: "Lounge Favorite",
    prepNote: "25 mins",
  },
  {
    id: "vip-suya-platter",
    name: "Executive Beef & Ram Suya Platter",
    category: "Grills & Suya",
    price: 7000,
    description:
      "Tender prime beef and ram strips dusted in roasted groundnut yaji spice, served with red onions, tomatoes, and masa.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
    badge: "Evening Pick",
    prepNote: "18 mins",
  },
  {
    id: "catfish-pepper-soup",
    name: "Point & Kill Catfish Pepper Soup",
    category: "Pepper Soup & Starters",
    price: 6800,
    description:
      "Fresh river catfish simmered in fragrant scent-leaf and calabash nutmeg broth—rich, warming, and aromatic.",
    image:
      "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=900&q=80",
    badge: "Chef's Specialty",
    prepNote: "20 mins",
  },
  {
    id: "assorted-goat-broth",
    name: "Spiced Goat Meat Pepper Soup & Agidi",
    category: "Pepper Soup & Starters",
    price: 4800,
    description:
      "Slow-tenderized goat cuts infused with traditional Nigerian botanicals, served piping hot with soft wrapped agidi.",
    image:
      "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=900&q=80",
    prepNote: "15 mins",
  },
  {
    id: "duro-sunset-mocktail",
    name: "Duro Street Velvet Sunset",
    category: "Lounge Cocktails & Wine",
    price: 3500,
    description:
      "Hibiscus-zobo reduction layered with pineapple, fresh lime, crushed mint, and sparkling ginger over crystal ice.",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    badge: "Signature Sip",
    prepNote: "5 mins",
  },
  {
    id: "chilled-palm-wine-carafe",
    name: "Chilled Classic Palm Wine Carafe",
    category: "Lounge Cocktails & Wine",
    price: 3000,
    description:
      "Crisp, naturally sweet Ogun palm wine served frosty in an earthenware-inspired lounge carafe.",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
    prepNote: "Chilled",
  },
];

export const GUEST_REVIEWS = [
  {
    author: "Sheriff Adebayo",
    role: "Google Local Guide · 60 Photos",
    rating: 5,
    quote:
      "Nice lounge. Restaurant is top notch and genuinely customer friendly. Great spot to unwind in Onikolobo.",
  },
  {
    author: "Oluwagbenga Olanrewaju",
    role: "Google Local Guide · Takeaway Guest",
    rating: 5,
    quote:
      "Interesting experience and I truly enjoyed my money. Quality food worth coming back for.",
  },
  {
    author: "Onikolobo Evening Regular",
    role: "Verified Diner",
    rating: 5,
    quote:
      "Cozy ambiance at Legacy House, smooth music, and well-seasoned grills that hit right every weekend.",
  },
];
import { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "The Draper",
    fabric: "Midnight Navy — Loro Piana Wool",
    price: "£2,850",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=1000&q=80",
    slug: "the-draper",
    description: "The classic two-piece suit reinvented for the modern boardroom. Cut from Loro Piana's Four Seasons Super 130s wool, this suit drapes perfectly while maintaining natural shape. Features a soft shoulder, medium-width notch lapel, and side adjusters on the trousers.",
    details: ["100% Wool by Loro Piana (260g/m)", "Half-canvas construction", "Soft natural shoulder", "Flat front trousers with side adjusters"]
  },
  {
    id: 2,
    name: "The Regent",
    fabric: "Charcoal Chalk Stripe — Holland & Sherry",
    price: "£3,100",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&q=80",
    slug: "the-regent",
    description: "A commanding presence. The chalk stripe is woven exclusively by Holland & Sherry in Yorkshire. Cut with a roped shoulder and wide peak lapels for an authoritative, structural silhouette.",
    details: ["100% British Wool (320g/m)", "Full-canvas construction", "Roped shoulder", "Double-breasted 6x2 closure"]
  },
  {
    id: 3,
    name: "The Clifton",
    fabric: "Stone Herringbone — Scabal Super 150s",
    price: "£2,650",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1000&q=80",
    slug: "the-clifton",
    description: "Ideal for the summer months and destination weddings. Unlined and completely unstructured, allowing the Scabal linen-wool blend to breathe naturally.",
    details: ["50% Linen, 50% Wool (220g/m)", "Unstructured, unlined", "Patch pockets", "Pleated trousers"]
  },
  {
    id: 4,
    name: "The Mayfair",
    fabric: "Camel Hair — Piacenza",
    price: "£2,900",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=700&q=80",
    slug: "the-mayfair",
  },
  {
    id: 5,
    name: "The Savile",
    fabric: "Black Barathea — Fox Brothers",
    price: "£3,400",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=700&q=80",
    slug: "the-savile",
  }
];

export const featuredProducts = products.slice(0, 3);

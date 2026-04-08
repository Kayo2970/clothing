import { NavLink } from "../types";

export const mainNavigation: NavLink[] = [
  { label: "Collections", href: "/collections" },
  { label: "Bespoke", href: "/bespoke" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Our Story", href: "/our-story" },
];

export const footerLinks = {
  collections: [
    { label: "All Suits", href: "/collections" },
    { label: "Two-Piece", href: "/collections/two-piece" },
    { label: "Three-Piece", href: "/collections/three-piece" },
    { label: "Tuxedos", href: "/collections/tuxedos" },
    { label: "Sport Coats", href: "/collections/sport-coats" },
  ],
  bespoke: [
    { label: "Our Process", href: "/bespoke" },
    { label: "Fabric Library", href: "/bespoke/fabrics" },
    { label: "Book a Fitting", href: "/bespoke/inquiry" },
    { label: "Our Story", href: "/our-story" },
    { label: "Journal", href: "/journal" },
  ],
  services: [
    { label: "Size Guide", href: "/size-guide" },
    { label: "Fabric Care", href: "/care-guide" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns & Alterations", href: "/returns" },
    { label: "Contact", href: "/contact" },
  ]
};

export const pressLogos = ["Financial Times", "The Times", "GQ", "Esquire", "Wallpaper*"];

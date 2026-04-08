export interface Product {
  id: number;
  name: string;
  fabric: string;
  price: string;
  image: string;
  slug: string;
  description?: string;
  details?: string[];
}

export interface LookbookItem {
  id: number;
  title: string;
  caption: string;
  image: string;
  desc: string;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

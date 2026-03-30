import Link from "next/link";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "The Draper",
    fabric: "Midnight Navy — Loro Piana Wool",
    price: "£2,850",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=700&q=80",
    slug: "the-draper",
  },
  {
    id: 2,
    name: "The Regent",
    fabric: "Charcoal Chalk Stripe — Holland & Sherry",
    price: "£3,100",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=700&q=80",
    slug: "the-regent",
  },
  {
    id: 3,
    name: "The Clifton",
    fabric: "Stone Herringbone — Scabal Super 150s",
    price: "£2,650",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=80",
    slug: "the-clifton",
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

export default function CollectionsPage() {
  return (
    <div className="bg-bg-primary pt-32 pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-4">
          Ready to Wear
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-text-primary mb-16">The Collection</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-16">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/collections/${product.slug}`}
              className="group flex-col flex"
            >
              <div className="relative aspect-[3/4] bg-bg-secondary w-full overflow-hidden mb-5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="font-display text-2xl text-text-primary group-hover:text-accent transition-colors duration-200">
                {product.name}
              </p>
              <p className="font-sans text-xs text-text-secondary mt-1">
                {product.fabric}
              </p>
              <p className="font-sans text-sm font-light text-text-primary mt-2">
                {product.price}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

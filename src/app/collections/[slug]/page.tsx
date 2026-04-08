import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

const products = [

const products = [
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
  }
];

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find(p => p.slug === params.slug) || products[0];
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="bg-bg-primary pt-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col md:flex-row gap-12 lg:gap-24 mb-24">
        {/* Gallery */}
        <div className="w-full md:w-1/2">
          <div className="relative aspect-[3/4] bg-bg-secondary w-full">
             <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover object-top"
                priority
              />
          </div>
        </div>

        {/* Info */}
        <div className="w-full md:w-1/2 pt-8 md:pt-16 flex flex-col justify-start">
          <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-4">
            {product.fabric}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl text-text-primary mb-6">
            {product.name}
          </h1>
          <p className="font-sans text-xl font-light text-text-primary mb-8 border-b border-bg-tertiary pb-8">
            {product.price}
          </p>

          <p className="font-sans text-sm font-light text-text-secondary leading-relaxed mb-10 max-w-lg">
            {product.description}
          </p>

          <div className="space-y-4 mb-16">
             <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-primary border-b border-bg-tertiary pb-2 inline-block">Construction Details</p>
             <ul className="space-y-3 pt-2">
               {product.details.map((detail, idx) => (
                 <li key={idx} className="font-sans font-light text-sm text-text-secondary flex gap-4">
                   <span className="text-accent">—</span> {detail}
                 </li>
               ))}
             </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mt-auto pb-10">
             <button
               onClick={() => addItem({
                 id: product.id,
                 name: product.name,
                 price: product.price,
                 image: product.image
               })}
               className="flex-1 bg-accent text-bg-primary font-sans text-xs tracking-[0.12em] uppercase py-5 px-6 hover:bg-accent-hover transition-colors cursor-pointer text-center"
             >
               Add to Bag
             </button>
             <Link href="/bespoke" className="flex-1 text-center border border-text-primary/30 text-text-primary font-sans text-xs tracking-[0.12em] uppercase py-5 px-6 hover:border-accent hover:text-accent transition-colors">
               Book Fitting
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

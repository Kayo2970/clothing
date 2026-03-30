import Image from "next/image";
import Link from "next/link";

const lookbookImages = [
  {
    id: 1,
    title: "Autumn–Winter 2025",
    caption: "The architecture of restraint",
    image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1200&q=80",
    desc: "Shot on location in brutalist concrete structures, exploring the juxtaposition of soft luxury textiles against severe environmental geometry."
  },
  {
    id: 2,
    title: "Resort 2026",
    caption: "Lightness without levity",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1200&q=80",
    desc: "Unstructured suiting built for equatorial transit. Featuring new blends of silk and linen curated exactly for high humidity."
  },
];

export default function LookbookPage() {
  return (
    <div className="bg-bg-primary pt-32 pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-4 text-center">
          Editorials
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-text-primary mb-20 text-center">The Lookbook</h1>

        <div className="flex flex-col gap-32 mb-20">
          {lookbookImages.map(section => (
            <div key={section.id} className="group flex flex-col items-center max-w-4xl mx-auto w-full">
              <div className="relative w-full aspect-[4/3] bg-bg-secondary overflow-hidden mb-8">
                <Image src={section.image} alt={section.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 900px" />
              </div>
              <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-3">
                {section.title}
              </p>
              <h2 className="font-display text-3xl text-text-primary mb-4">
                {section.caption}
              </h2>
              <p className="font-sans text-sm font-light text-text-secondary text-center max-w-lg leading-relaxed">
                {section.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/collections" className="inline-block border border-text-primary/30 text-text-primary font-sans text-xs tracking-[0.12em] uppercase py-5 px-10 hover:border-accent hover:text-accent transition-colors">
             Shop The Collection
          </Link>
        </div>
      </div>
    </div>
  );
}

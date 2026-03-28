import Link from "next/link";
import Image from "next/image";

// ─── Data ─────────────────────────────────────────────────────────────────────

const featuredProducts = [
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
];

const lookbookImages = [
  {
    id: 1,
    title: "Autumn–Winter 2025",
    caption: "The architecture of restraint",
    image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=900&q=80",
  },
  {
    id: 2,
    title: "Resort 2026",
    caption: "Lightness without levity",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=80",
  },
];

const pressLogos = ["Financial Times", "The Times", "GQ", "Esquire", "Wallpaper*"];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <BrandStatement />
      <LookbookPreview />
      <PressBar />
      <NewsletterSignup />
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-end overflow-hidden">
      {/* Background — swap for <video autoPlay muted loop playsInline> in production */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=85"
          alt="Tailoring atelier"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-10 pb-16 md:pb-24">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-4">
          New Arrivals — Spring 2026
        </p>
        <h1 className="font-display font-light text-5xl md:text-7xl lg:text-8xl text-text-primary leading-[1.05] max-w-2xl mb-10">
          Dressed for<br />
          <em>who you are</em>
        </h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/collections"
            className="inline-flex items-center justify-center font-sans text-xs tracking-[0.12em] uppercase text-bg-primary bg-accent px-8 py-4 hover:bg-accent-hover transition-colors duration-200"
          >
            Explore the Collection
          </Link>
          <Link
            href="/bespoke"
            className="inline-flex items-center justify-center font-sans text-xs tracking-[0.12em] uppercase text-text-primary border border-text-primary/30 px-8 py-4 hover:border-accent hover:text-accent transition-colors duration-200"
          >
            Book a Fitting
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-40">
        <div className="w-px h-10 bg-text-primary" />
      </div>
    </section>
  );
}

// ─── Featured Products ─────────────────────────────────────────────────────────

function FeaturedProducts() {
  return (
    <section className="bg-bg-primary py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-2">
              Ready to Wear
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-text-primary">
              The Collection
            </h2>
          </div>
          <Link
            href="/collections"
            className="hidden md:inline-flex font-sans text-xs tracking-[0.12em] uppercase text-text-secondary hover:text-accent transition-colors duration-200 items-center gap-2"
          >
            View all
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Grid — 3-up desktop, horizontal scroll mobile */}
        <div className="flex gap-5 overflow-x-auto pb-4 md:pb-0 md:grid md:grid-cols-3 md:gap-6 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory md:snap-none scrollbar-hide">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex md:hidden">
          <Link
            href="/collections"
            className="inline-flex font-sans text-xs tracking-[0.12em] uppercase text-text-secondary hover:text-accent transition-colors duration-200 items-center gap-2"
          >
            View all
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof featuredProducts)[0] }) {
  return (
    <Link
      href={`/collections/${product.slug}`}
      className="group flex-shrink-0 w-[72vw] sm:w-[50vw] md:w-auto snap-start"
    >
      <div className="relative aspect-[3/4] bg-bg-secondary overflow-hidden mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 72vw, 33vw"
        />
      </div>
      <div className="space-y-1">
        <p className="font-display text-xl text-text-primary group-hover:text-accent transition-colors duration-200">
          {product.name}
        </p>
        <p className="font-sans text-xs text-text-secondary leading-relaxed">
          {product.fabric}
        </p>
        <p className="font-sans text-sm font-light text-text-primary pt-1">
          {product.price}
        </p>
      </div>
    </Link>
  );
}

// ─── Brand Statement ───────────────────────────────────────────────────────────

function BrandStatement() {
  return (
    <section className="bg-bg-secondary py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-8">
            Our Philosophy
          </p>
          <p className="font-display font-light text-3xl md:text-5xl text-text-primary leading-[1.25]">
            A suit is not a uniform.<br />
            It is a considered decision —<br />
            <em>a statement made in cloth.</em>
          </p>
          <div className="mt-10 w-12 h-px bg-accent mx-auto" />
          <p className="font-sans text-sm font-light text-text-secondary leading-relaxed mt-8 max-w-xl mx-auto">
            Every Maison piece is made to endure — in construction, in
            proportion, and in meaning. We work with mills whose names appear
            on fabrics, not labels.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Lookbook Preview ──────────────────────────────────────────────────────────

function LookbookPreview() {
  return (
    <section className="bg-bg-primary py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-2">
              Editorial
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-text-primary">
              Lookbook
            </h2>
          </div>
          <Link
            href="/lookbook"
            className="hidden md:inline-flex font-sans text-xs tracking-[0.12em] uppercase text-text-secondary hover:text-accent transition-colors duration-200 items-center gap-2"
          >
            All editorials
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {lookbookImages.map((item) => (
            <Link
              key={item.id}
              href="/lookbook"
              className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <p className="font-sans text-xs tracking-[0.12em] uppercase text-accent mb-2">
                  {item.title}
                </p>
                <p className="font-display text-2xl md:text-3xl text-text-primary">
                  {item.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Press Bar ─────────────────────────────────────────────────────────────────

function PressBar() {
  return (
    <section className="bg-bg-secondary border-y border-bg-tertiary py-10 md:py-12">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-text-secondary text-center mb-8">
          As seen in
        </p>
        <div className="flex items-center justify-center gap-8 md:gap-14 flex-wrap">
          {pressLogos.map((name) => (
            <span
              key={name}
              className="font-display text-lg md:text-xl text-bg-tertiary tracking-widest uppercase select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter ────────────────────────────────────────────────────────────────

function NewsletterSignup() {
  return (
    <section className="bg-bg-primary py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 text-center">
        <div className="max-w-lg mx-auto">
          <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-4">
            The Journal
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-text-primary mb-3">
            Notes on dress
          </h2>
          <p className="font-sans text-sm font-light text-text-secondary mb-8 leading-relaxed">
            Writing on fabric, fit, and the considered wardrobe. Sent rarely,
            never carelessly.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 border border-bg-tertiary focus-within:border-accent/50 transition-colors duration-200">
            <input
              type="email"
              placeholder="Your email address"
              required
              className="flex-1 bg-transparent px-5 py-4 font-sans text-sm text-text-primary placeholder:text-text-secondary/50 outline-none"
            />
            <button
              type="submit"
              className="font-sans text-xs tracking-[0.12em] uppercase text-bg-primary bg-accent px-6 py-4 hover:bg-accent-hover transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              Subscribe
            </button>
          </form>
          <p className="font-sans text-xs text-text-secondary/50 mt-4">
            Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Utilities ────────────────────────────────────────────────────────────────

function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

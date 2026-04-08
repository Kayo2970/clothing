import Image from "next/image";
import Link from "next/link";

export default function OurStoryPage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          <div className="relative aspect-[3/4] bg-bg-secondary overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1555529669-6e59eeT687a8?w=1000&q=80"
              alt="The Master Tailor"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">
              Our Heritage
            </p>
            <h1 className="font-display text-4xl md:text-6xl text-text-primary mb-8 leading-tight">
              Crafted in the heart <br />of Savile Row
            </h1>
            <p className="font-sans text-sm font-light text-text-secondary leading-relaxed mb-6 max-w-lg">
              Maison was founded on a singular obsession: the pursuit of the perfect silhouette. For three generations, we have operated from our atelier on Savile Row, blending the rigorous discipline of traditional British tailoring with a modern, editorial sensibility.
            </p>
            <p className="font-sans text-sm font-light text-text-secondary leading-relaxed mb-10 max-w-lg">
              We believe that a garment should not merely fit the body, but elevate the presence of the wearer. This commitment to precision is why we source only the finest cloths from the historic mills of Yorkshire and Biella.
            </p>
            <Link
              href="/bespoke"
              className="inline-flex items-center justify-center font-sans text-xs tracking-[0.12em] uppercase text-bg-primary bg-accent px-8 py-4 hover:bg-accent-hover transition-colors duration-200 w-fit"
            >
              Experience Bespoke
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl text-text-primary mb-4">The Cloth</h3>
            <p className="font-sans text-sm font-light text-text-secondary leading-relaxed">
              We maintain exclusive partnerships with Loro Piana, Holland & Sherry, and Scabal, ensuring our clients have access to the rarest textiles in the world.
            </p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl text-text-primary mb-4">The Cut</h3>
            <p className="font-sans text-sm font-light text-text-secondary leading-relaxed">
              Each pattern is hand-drawn on brown paper, capturing the unique nuances of the individual's posture and movement.
            </p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl text-text-primary mb-4">The Finish</h3>
            <p className="font-sans text-sm font-light text-text-secondary leading-relaxed">
              Our finishing touches—from the hand-sewn buttonholes to the precise pick-stitching—are the hallmarks of true artisanry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

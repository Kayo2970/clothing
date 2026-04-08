import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    id: 1,
    title: "The Architecture of a Shoulder",
    excerpt: "Exploring the subtle difference between the roped shoulder and the natural Neapolitan slope.",
    category: "Tailoring",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=1000&q=80",
    date: "Mar 12, 2026"
  },
  {
    id: 2,
    title: "The Return of the Double-Breasted",
    excerpt: "Why the 6x2 configuration remains the definitive statement of authority and elegance.",
    category: "Style",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&q=80",
    date: "Feb 28, 2026"
  },
  {
    id: 3,
    title: "Understanding Super 150s Wool",
    excerpt: "A deep dive into the micron count and the breathability of high-twist luxury fabrics.",
    category: "Fabrics",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1000&q=80",
    date: "Jan 15, 2026"
  }
];

export default function JournalPage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="text-center mb-20">
          <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-4">
            The Journal
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-text-primary mb-6">Notes on Dress</h1>
          <p className="font-sans text-sm font-light text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Writing on fabric, fit, and the considered wardrobe. A collection of essays on the art of tailoring and the philosophy of minimalism.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {articles.map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] bg-bg-secondary overflow-hidden mb-6">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="font-sans text-xs tracking-[0.12em] uppercase text-accent mb-3">
                {article.category} — {article.date}
              </p>
              <h2 className="font-display text-2xl text-text-primary mb-4 group-hover:text-accent transition-colors duration-200">
                {article.title}
              </h2>
              <p className="font-sans text-sm font-light text-text-secondary leading-relaxed mb-6">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-2 text-text-primary font-sans text-xs tracking-[0.12em] uppercase group-hover:gap-3 transition-all duration-300">
                Read Essay
                <span className="text-accent">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function BespokePage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24 text-center">
      <div className="max-w-2xl mx-auto px-6">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">
          The Process
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-text-primary mb-8">Bespoke Fitting</h1>
        <p className="font-sans text-sm font-light text-text-secondary leading-relaxed mb-16">
          Every piece is shaped directly on the body by our master tailors. Schedule a consultation at our London atelier to discuss your requirements, explore our cloth library, and undergo your initial measurements. Waitlist times currently average 6–8 weeks.
        </p>
        
        <form className="max-w-md mx-auto space-y-6 text-left">
          <div className="flex flex-col gap-2">
             <label className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary">Name</label>
             <input type="text" className="bg-bg-secondary w-full p-4 text-sm font-sans text-text-primary border border-transparent focus:border-accent outline-none" placeholder="Julian Anderson" />
          </div>
          <div className="flex flex-col gap-2">
             <label className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary">Email Address</label>
             <input type="email" className="bg-bg-secondary w-full p-4 text-sm font-sans text-text-primary border border-transparent focus:border-accent outline-none" placeholder="julian@example.com" />
          </div>
          <div className="flex flex-col gap-2">
             <label className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary">Occasion or Interest</label>
             <select className="bg-bg-secondary w-full p-4 text-sm font-sans text-text-primary border border-transparent focus:border-accent outline-none appearance-none">
               <option>Daily Wardrobe</option>
               <option>Wedding/Event</option>
               <option>Eveningwear</option>
               <option>General Inquiry</option>
             </select>
          </div>
          <button type="button" className="w-full bg-accent text-bg-primary font-sans text-xs tracking-[0.12em] uppercase py-5 hover:bg-accent-hover transition-colors mt-4">
            Submit Request
          </button>
        </form>

        <div className="mt-20">
          <Link href="/" className="inline-block text-text-secondary font-sans text-xs tracking-[0.12em] uppercase border-b border-text-secondary pb-1 hover:text-accent transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

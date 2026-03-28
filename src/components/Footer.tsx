import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-bg-tertiary">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16">
          <div>
            <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary mb-5">
              Collections
            </p>
            <ul className="space-y-3">
              {[
                ["All Suits", "/collections"],
                ["Two-Piece", "/collections/two-piece"],
                ["Three-Piece", "/collections/three-piece"],
                ["Tuxedos", "/collections/tuxedos"],
                ["Sport Coats", "/collections/sport-coats"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary mb-5">
              Bespoke
            </p>
            <ul className="space-y-3">
              {[
                ["Our Process", "/bespoke"],
                ["Fabric Library", "/bespoke/fabrics"],
                ["Book a Fitting", "/bespoke/inquiry"],
                ["Our Story", "/our-story"],
                ["Journal", "/journal"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary mb-5">
              Client Services
            </p>
            <ul className="space-y-3">
              {[
                ["Size Guide", "/size-guide"],
                ["Fabric Care", "/care-guide"],
                ["Shipping", "/shipping"],
                ["Returns & Alterations", "/returns"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary mb-5">
              Visit
            </p>
            <address className="not-italic font-sans text-sm text-text-secondary leading-relaxed">
              14 Savile Row<br />
              London, W1S 3JN<br />
              United Kingdom
            </address>
            <p className="font-sans text-sm text-text-secondary mt-4">
              Mon–Sat, 10:00–18:00
            </p>
            <Link
              href="/contact"
              className="inline-block mt-4 font-sans text-xs tracking-[0.12em] uppercase text-accent hover:text-accent-hover transition-colors duration-200"
            >
              Book an appointment
            </Link>
          </div>
        </div>

        <div className="border-t border-bg-tertiary pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-xl tracking-[0.25em] text-text-secondary hover:text-text-primary transition-colors duration-200 uppercase"
          >
            Maison
          </Link>
          <p className="font-sans text-xs text-text-secondary">
            &copy; {new Date().getFullYear()} Maison. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="font-sans text-xs text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="font-sans text-xs text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

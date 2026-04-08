export default function TermsPage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">Legal</p>
        <h1 className="font-display text-4xl text-text-primary mb-12">Terms of Service</h1>
        <div className="font-sans text-sm font-light text-text-secondary leading-relaxed space-y-6">
          <p>Welcome to Maison. By accessing our site and services, you agree to be bound by the following terms and conditions.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Bespoke Commissions</h2>
          <p>All bespoke garments require a non-refundable deposit. The final balance is due upon the penultimate fitting.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Intellectual Property</h2>
          <p>All designs, imagery, and content on this website are the exclusive property of Maison and may not be reproduced without written consent.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Governing Law</h2>
          <p>These terms are governed by the laws of England and Wales.</p>
        </div>
      </div>
    </div>
  );
}

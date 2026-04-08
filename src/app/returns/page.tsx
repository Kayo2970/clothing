export default function ReturnsPage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">Client Services</p>
        <h1 className="font-display text-4xl text-text-primary mb-12">Returns & Alterations</h1>
        <div className="font-sans text-sm font-light text-text-secondary leading-relaxed space-y-6">
          <p>Due to the nature of our artisanal production, we maintain a strict policy regarding returns.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Ready-to-Wear</h2>
          <p>Unworn items with tags attached may be returned for store credit within 14 days of delivery.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Bespoke Commissions</h2>
          <p>Bespoke garments are created specifically for the individual and are therefore non-refundable. However, we provide complimentary alterations for the first 12 months to ensure a perfect fit.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">How to Initiate</h2>
          <p>Please contact concierge@maison.com to arrange a return or alteration appointment.</p>
        </div>
      </div>
    </div>
  );
}

export default function ShippingPage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">Client Services</p>
        <h1 className="font-display text-4xl text-text-primary mb-12">Shipping</h1>
        <div className="font-sans text-sm font-light text-text-secondary leading-relaxed space-y-6">
          <p>Maison provides complimentary insured shipping on all ready-to-wear orders globally.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Delivery Times</h2>
          <p>Domestic orders (UK) typically arrive within 2–3 business days. International shipments are delivered via DHL Express and typically arrive within 5–7 business days.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Packaging</h2>
          <p>Our garments are shipped in breathable, acid-free garment bags and reinforced boxes to ensure they arrive in pristine condition.</p>
        </div>
      </div>
    </div>
  );
}

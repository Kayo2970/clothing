export default function CareGuidePage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">Client Services</p>
        <h1 className="font-display text-4xl text-text-primary mb-12">Fabric Care</h1>
        <div className="font-sans text-sm font-light text-text-secondary leading-relaxed space-y-8">
          <p>Luxury fabrics require a considered approach to maintenance to ensure their longevity and structural integrity.</p>

          <div className="space-y-4">
            <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">General Care</h2>
            <p>Avoid frequent dry cleaning, as the chemicals can strip the natural oils from the wool. We recommend a professional steam and press once a season.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Brushing</h2>
            <p>Use a natural boar-bristle garment brush to remove surface dust and lint after each wear. This prevents particles from embedding in the weave.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Hanging</h2>
            <p>Always use wide, contoured wooden hangers to preserve the shape of the shoulder. Never use wire hangers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">Legal</p>
        <h1 className="font-display text-4xl text-text-primary mb-12">Privacy Policy</h1>
        <div className="font-sans text-sm font-light text-text-secondary leading-relaxed space-y-6">
          <p>At Maison, we are committed to protecting the privacy of our clients. This policy outlines how we collect, use, and safeguard your personal information.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Information Collection</h2>
          <p>We collect personal data necessary to provide our bespoke services, including measurements, contact details, and payment information. This data is handled with the utmost discretion.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Data Usage</h2>
          <p>Your information is used exclusively to facilitate the creation of your garments and to manage your account. We do not sell or trade client data to third parties.</p>
          <h2 className="text-text-primary font-medium uppercase tracking-wider text-xs">Security</h2>
          <p>We employ industry-standard security measures to ensure that your personal data is stored safely and accessed only by authorized personnel.</p>
        </div>
      </div>
    </div>
  );
}

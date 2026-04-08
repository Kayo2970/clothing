export default function SizeGuidePage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">Client Services</p>
        <h1 className="font-display text-4xl text-text-primary mb-12">Size Guide</h1>
        <div className="font-sans text-sm font-light text-text-secondary leading-relaxed space-y-12">
          <p>While we specialize in bespoke tailoring, our ready-to-wear collection follows a disciplined European silhouette. Please refer to the measurements below.</p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-bg-tertiary">
              <thead>
                <tr className="border-b border-bg-tertiary">
                  <th className="p-4 font-medium text-text-primary uppercase tracking-widest text-xs">Size</th>
                  <th className="p-4 font-medium text-text-primary uppercase tracking-widest text-xs">Chest (cm)</th>
                  <th className="p-4 font-medium text-text-primary uppercase tracking-widest text-xs">Waist (cm)</th>
                  <th className="p-4 font-medium text-text-primary uppercase tracking-widest text-xs">Shoulder (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bg-tertiary">
                <tr><td className="p-4">46</td><td className="p-4">92-96</td><td className="p-4">80-84</td><td className="p-4">44</td></tr>
                <tr><td className="p-4">48</td><td className="p-4">96-100</td><td className="p-4">84-88</td><td className="p-4">45</td></tr>
                <tr><td className="p-4">50</td><td className="p-4">100-104</td><td className="p-4">88-92</td><td className="p-4">46</td></tr>
                <tr><td className="p-4">52</td><td className="p-4">104-108</td><td className="p-4">92-96</td><td className="p-4">47</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs italic opacity-60">Note: For a precise fit, we recommend booking a fitting at our Savile Row atelier.</p>
        </div>
      </div>
    </div>
  );
}

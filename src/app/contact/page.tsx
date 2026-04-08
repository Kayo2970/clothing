import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="font-sans text-xs tracking-[0.18em] uppercase text-accent mb-6">
              Connect
            </p>
            <h1 className="font-display text-4xl md:text-6xl text-text-primary mb-8">Contact the Atelier</h1>
            <p className="font-sans text-sm font-light text-text-secondary leading-relaxed mb-12 max-w-lg">
              For inquiries regarding bespoke commissions, ready-to-wear collections, or to arrange a private consultation, please use the form below or contact us directly.
            </p>

            <div className="space-y-8 mb-16">
              <div className="flex flex-col gap-2">
                <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-primary mb-2">Address</p>
                <p className="font-sans text-sm font-light text-text-secondary">
                  14 Savile Row<br />London, W1S 3JN<br />United Kingdom
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-primary mb-2">Email</p>
                <p className="font-sans text-sm font-light text-text-secondary">
                  concierge@maison.com
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-sans text-xs tracking-[0.12em] uppercase text-text-primary mb-2">Hours</p>
                <p className="font-sans text-sm font-light text-text-secondary">
                  Mon–Sat, 10:00–18:00
                </p>
              </div>
            </div>
          </div>

          <div className="bg-bg-secondary p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary">Full Name</label>
                  <input type="text" className="bg-bg-primary w-full p-4 text-sm font-sans text-text-primary border border-transparent focus:border-accent outline-none" placeholder="Julian Anderson" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary">Email Address</label>
                  <input type="email" className="bg-bg-primary w-full p-4 text-sm font-sans text-text-primary border border-transparent focus:border-accent outline-none" placeholder="julian@example.com" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary">Subject</label>
                <select className="bg-bg-primary w-full p-4 text-sm font-sans text-text-primary border border-transparent focus:border-accent outline-none appearance-none">
                  <option>Bespoke Inquiry</option>
                  <option>Ready-to-Wear Query</option>
                  <option>Appointment Request</option>
                  <option>Press/Collaborations</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs tracking-[0.12em] uppercase text-text-secondary">Message</label>
                <textarea rows={5} className="bg-bg-primary w-full p-4 text-sm font-sans text-text-primary border border-transparent focus:border-accent outline-none" placeholder="How may we assist you?"></textarea>
              </div>
              <button type="button" className="w-full bg-accent text-bg-primary font-sans text-xs tracking-[0.12em] uppercase py-5 hover:bg-accent-hover transition-colors mt-4">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

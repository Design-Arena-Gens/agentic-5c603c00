import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="grid gap-10">
      <section className="grid md:grid-cols-2 items-center gap-8">
        <div>
          <h1 className="text-4xl font-semibold leading-tight">AdGen ? AI Ad Image Generator for Facebook & Instagram</h1>
          <p className="mt-4 text-neutral-600">Turn a product photo and a short prompt into polished, ad?ready creatives in 1080?1080 or 1080?1350, with Modern, Minimal, Ecommerce, or Luxury styles.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/create" className="px-5 py-3 rounded-xl bg-brand-600 text-white hover:bg-brand-700">Create Ad</Link>
            <a href="#features" className="px-5 py-3 rounded-xl border">Learn More</a>
          </div>
        </div>
        <div className="card p-4">
          <div className="aspect-square bg-gradient-to-br from-brand-100 to-brand-300 rounded-xl flex items-center justify-center">
            <span className="text-brand-900/70 font-medium">Your Ad Preview</span>
          </div>
        </div>
      </section>

      <section id="features" className="grid md:grid-cols-4 gap-4">
        {["Prompt + Product","Two Sizes","Four Styles","Download Ready"].map((t, i) => (
          <div key={i} className="card p-5">
            <h3 className="font-medium">{t}</h3>
            <p className="text-sm text-neutral-600 mt-2">High?quality outputs tailored for social ads.</p>
          </div>
        ))}
      </section>
    </div>
  );
}

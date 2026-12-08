import { ButtonLink } from '../ui/Button'
import { HeroVisual } from '../art/HeroVisual'

export function HeroSection() {
  return (
    <section className="grain relative isolate overflow-hidden bg-night text-white" aria-labelledby="hero-title">
      <div className="grid-lines absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]" />
      <div className="absolute -right-40 -top-40 -z-10 h-[720px] w-[720px] rounded-full bg-sky/[0.07] blur-[120px]" />
      <div className="container-x relative grid min-h-[100svh] items-center gap-8 pb-16 pt-32 lg:grid-cols-12 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-7 xl:col-span-7">
          <p className="eyebrow mb-8 text-white/60" data-reveal>
            Building Brands for the Age of AI Search
          </p>
          <h1 id="hero-title" className="text-hero font-extrabold leading-[0.95] tracking-[-0.045em]">
            Your Business Deserves to Be <span className="relative whitespace-nowrap">Found<span className="text-sky">.</span></span>
          </h1>
          <div className="mt-10 max-w-xl space-y-5" data-reveal style={{ ['--reveal-delay' as string]: '160ms' }}>
            <p className="text-lg leading-relaxed text-white/70 sm:text-xl">
              We design and develop high-performance websites that build brand authority, strengthen search visibility and position businesses for the future of AI-powered discovery.
            </p>
            <p className="font-display text-lg font-semibold text-white sm:text-xl">
              From Google to ChatGPT, we help your business become the answer.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" data-reveal style={{ ['--reveal-delay' as string]: '240ms' }}>
            <ButtonLink to="/contact/" size="lg">Let&apos;s Talk</ButtonLink>
            <ButtonLink to="/services/" size="lg" variant="outline-light">Explore Our Services</ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[420px] sm:max-w-[520px] lg:col-span-5 lg:max-w-none" data-reveal style={{ ['--reveal-delay' as string]: '200ms' }}>
          <div className="aspect-square">
            <HeroVisual />
          </div>
        </div>
      </div>
      <div className="container-x relative pb-10">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/50">
          <span>Website design</span>
          <span>Development</span>
          <span>Technical SEO</span>
          <span>GEO / AEO</span>
          <span>Structured data</span>
        </div>
      </div>
    </section>
  )
}

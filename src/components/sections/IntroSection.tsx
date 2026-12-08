export function IntroSection() {
  return (
    <section className="on-light bg-paper py-24 lg:py-36" aria-labelledby="intro-title">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6 text-grey-ink" data-reveal>Why it matters now</p>
          <h2 id="intro-title" className="text-display font-bold leading-[1.02] text-ink" data-reveal>
            Search Is Changing. Your Website Should Too.
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-[1.75] text-grey-ink lg:col-span-6 lg:col-start-7 lg:pt-16" data-reveal>
          <p className="font-display text-2xl font-semibold leading-snug text-ink">
            People are no longer relying exclusively on traditional search engines to discover businesses. They are asking AI assistants for recommendations, researching professional services and looking for trusted answers.
          </p>
          <p>Your website needs to do more than look good.</p>
          <p>
            It needs to communicate expertise, establish credibility, provide useful answers and make your business understandable to search engines and AI systems.
          </p>
          <p>
            ASK Marketing combines website design, development, technical SEO and Generative Engine Optimization to help businesses adapt to this changing digital landscape.
          </p>
        </div>
      </div>
    </section>
  )
}

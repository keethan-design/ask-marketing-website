import { ButtonLink } from '../ui/Button'

export function CTASection({
  title = 'Ready to Build Something That Moves Your Business Forward?',
  text = "Let's create a digital presence that positions your business for what's next.",
  button = 'START A CONVERSATION',
  secondary,
}: {
  title?: string
  text?: string
  button?: string
  secondary?: { label: string; to: string }
}) {
  return (
    <section className="bg-white px-3 pb-3 sm:px-4 sm:pb-4" aria-labelledby="cta-title">
      <div className="grain relative isolate overflow-hidden rounded-[32px] bg-night text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_120%,rgba(124,196,250,0.35),transparent_55%)]" />
        <div className="grid-lines absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="container-x py-24 lg:py-32">
          <div className="max-w-4xl">
            <h2 id="cta-title" className="text-display font-extrabold leading-[1] tracking-[-0.04em]" data-reveal>{title}</h2>
            <p className="mt-6 max-w-xl text-lg text-white/70 sm:text-xl" data-reveal>{text}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" data-reveal>
              <ButtonLink to="/contact/" size="lg" className="tracking-[0.08em]">{button}</ButtonLink>
              {secondary && <ButtonLink to={secondary.to} size="lg" variant="outline-light">{secondary.label}</ButtonLink>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

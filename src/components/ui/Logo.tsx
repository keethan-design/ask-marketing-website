/** ASK Marketing wordmark, recoloured from the supplied navy artwork to the site palette. */
export function Logo({ tone = 'light', className = 'h-10 w-auto' }: { tone?: 'light' | 'dark'; className?: string }) {
  const name = tone === 'light' ? 'wordmark-light' : 'wordmark-dark'
  return (
    <picture>
      <source srcSet={`${import.meta.env.BASE_URL}brand/${name}.webp`} type="image/webp" />
      <img
        src={`${import.meta.env.BASE_URL}brand/${name}.png`}
        alt="ASK Marketing"
        width={305}
        height={189}
        className={className}
        decoding="async"
      />
    </picture>
  )
}

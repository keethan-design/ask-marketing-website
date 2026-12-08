import type { ContactField } from '../../config/site'

/**
 * Renders a contact value from SITE.contact. Placeholder values are visibly marked
 * (dashed underline + "to be confirmed" tooltip) so they are easy to spot and replace.
 */
export function ContactDetail({ field, className = '' }: { field: ContactField; className?: string }) {
  const marker = field.placeholder ? 'underline decoration-dashed decoration-sky/60 underline-offset-4' : ''
  const title = field.placeholder ? `${field.label}: placeholder, to be confirmed` : undefined
  if (field.href && !field.placeholder) {
    return (
      <a href={field.href} className={`transition-colors hover:text-sky ${className}`}>
        {field.value}
      </a>
    )
  }
  return (
    <span className={`${marker} ${className}`} title={title} data-placeholder={field.placeholder || undefined}>
      {field.value}
    </span>
  )
}

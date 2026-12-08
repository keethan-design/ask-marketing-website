import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { SITE } from '../config/site'
import { ArrowRight, Check } from './ui/Icons'

/**
 * Contact form with real validation and real submission.
 *
 * Submission: POSTs JSON to SITE.formEndpoint (set VITE_FORM_ENDPOINT at build
 * time — see src/config/site.ts). The success state is shown ONLY after the
 * endpoint returns a 2xx response. If no endpoint is configured, the form shows
 * an explicit "not connected" error with the email fallback instead of faking
 * success.
 */

export const INDUSTRY_OPTIONS = ['Real Estate', 'Mortgage', 'Legal', 'Small Business', 'Other'] as const
export const SERVICE_OPTIONS = [
  'Website design',
  'Website development',
  'Website redesign',
  'Technical SEO',
  'GEO / AEO optimization',
  'Structured data / schema',
  'Content strategy',
  'AI search monitoring',
] as const
export const BUDGET_OPTIONS = ['Under $10,000', '$10,000 – $25,000', '$25,000 – $50,000', '$50,000+', 'Not sure yet'] as const

interface Values {
  fullName: string
  businessName: string
  email: string
  phone: string
  industry: string
  services: string[]
  budget: string
  details: string
  consent: boolean
  company_website: string // honeypot
}
type Errors = Partial<Record<keyof Values, string>>

const initial: Values = {
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  industry: '',
  services: [],
  budget: '',
  details: '',
  consent: false,
  company_website: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s.-]{7,20}$/

export function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (v.businessName.trim().length < 2) e.businessName = 'Please enter your business name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address, for example name@company.com.'
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.'
  else if (!PHONE_RE.test(v.phone.trim()) || v.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.'
  if (!v.industry) e.industry = 'Please select your industry.'
  if (v.services.length === 0) e.services = 'Please select at least one service.'
  if (v.details.trim().length < 20) e.details = 'Please tell us a little more about your project (at least 20 characters).'
  else if (v.details.length > 5000) e.details = 'Please keep project details under 5,000 characters.'
  if (!v.consent) e.consent = 'Please confirm you agree to us contacting you about your inquiry.'
  return e
}

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

const fieldBase =
  'block w-full rounded-xl border bg-white px-4 py-3.5 text-base text-ink placeholder:text-grey transition-colors focus:outline-none focus:ring-2 focus:ring-ink/80 focus:ring-offset-0'
const labelBase = 'mb-2 block text-sm font-semibold text-ink'

export function ContactForm() {
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const uid = useId()
  const id = (n: string) => `${uid}-${n}`

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    const next = { ...values, [k]: val }
    setValues(next)
    if (touched[k]) setErrors((prev) => ({ ...prev, [k]: validate(next)[k] }))
  }
  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors((prev) => ({ ...prev, [k]: validate(values)[k] }))
  }
  const toggleService = (s: string) =>
    set('services', values.services.includes(s) ? values.services.filter((x) => x !== s) : [...values.services, s])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(initial).map((k) => [k, true])))
    const firstError = Object.keys(errs)[0]
    if (firstError) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstError}"]`)
      el?.focus()
      return
    }
    // Honeypot: bots fill hidden fields. Silently stop without claiming success.
    if (values.company_website) {
      setStatus({ kind: 'error', message: 'Your inquiry could not be sent. Please email us directly.' })
      return
    }
    if (!SITE.formEndpoint) {
      // ⚠ NOT CONFIGURED: set VITE_FORM_ENDPOINT (see src/config/site.ts).
      console.warn('[ContactForm] No form endpoint configured. Set VITE_FORM_ENDPOINT in src/config/site.ts or your environment.')
      setStatus({
        kind: 'error',
        message: `Online inquiries are not connected yet, so your message has not been sent. Please email ${SITE.contact.email.value} instead.`,
      })
      statusRef.current?.focus()
      return
    }
    setStatus({ kind: 'sending' })
    try {
      const { company_website: _hp, ...payload } = values
      void _hp
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, source: typeof window !== 'undefined' ? window.location.href : '', submittedAt: new Date().toISOString() }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus({ kind: 'sent' })
      setValues(initial)
      setTouched({})
    } catch (err) {
      console.error('[ContactForm] submission failed', err)
      setStatus({
        kind: 'error',
        message: `Something went wrong and your inquiry was not sent. Please try again, or email ${SITE.contact.email.value}.`,
      })
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (status.kind === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[28px] border border-line bg-paper p-10 text-center sm:p-14">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky text-ink">
          <Check className="h-6 w-6" />
        </span>
        <h2 className="mt-6 text-3xl font-bold text-ink">Thank you. Your inquiry has been sent.</h2>
        <p className="mx-auto mt-4 max-w-md text-grey-ink">
          We have received your details and will be in touch. Expected response time: {SITE.contact.responseTime.value}.
        </p>
        <button type="button" onClick={() => setStatus({ kind: 'idle' })} className="mt-8 text-sm font-semibold text-ink underline decoration-sky decoration-2 underline-offset-4">
          Send another inquiry
        </button>
      </div>
    )
  }

  const err = (k: keyof Values) => (touched[k] ? errors[k] : undefined)
  const describedBy = (k: keyof Values, hint?: string) => [err(k) ? id(`${k}-err`) : '', hint ?? ''].filter(Boolean).join(' ') || undefined
  const border = (k: keyof Values) => (err(k) ? 'border-red-600' : 'border-ink/15 hover:border-ink/35')
  const ErrorMsg = ({ k }: { k: keyof Values }) =>
    err(k) ? (
      <p id={id(`${k}-err`)} className="mt-2 text-sm font-medium text-red-700">
        {err(k)}
      </p>
    ) : null

  const text = (k: 'fullName' | 'businessName' | 'email' | 'phone', label: string, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={id(k)} className={labelBase}>
        {label} <span aria-hidden="true" className="text-grey">*</span>
      </label>
      <input
        id={id(k)}
        data-field={k}
        name={k}
        type={type}
        autoComplete={autoComplete}
        required
        aria-required="true"
        aria-invalid={!!err(k)}
        aria-describedby={describedBy(k)}
        value={values[k]}
        onChange={(e) => set(k, e.target.value)}
        onBlur={() => blur(k)}
        className={`${fieldBase} ${border(k)}`}
      />
      <ErrorMsg k={k} />
    </div>
  )

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="on-light space-y-7" aria-describedby={id('req')}>
      <p id={id('req')} className="text-sm text-grey-ink">
        Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {text('fullName', 'Full name', 'text', 'name')}
        {text('businessName', 'Business name', 'text', 'organization')}
        {text('email', 'Email address', 'email', 'email')}
        {text('phone', 'Phone number', 'tel', 'tel')}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id('industry')} className={labelBase}>
            Industry <span aria-hidden="true" className="text-grey">*</span>
          </label>
          <select
            id={id('industry')}
            data-field="industry"
            name="industry"
            required
            aria-required="true"
            aria-invalid={!!err('industry')}
            aria-describedby={describedBy('industry')}
            value={values.industry}
            onChange={(e) => set('industry', e.target.value)}
            onBlur={() => blur('industry')}
            className={`${fieldBase} ${border('industry')} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23151719'%20stroke-width='2'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-12`}
          >
            <option value="">Select your industry</option>
            {INDUSTRY_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <ErrorMsg k="industry" />
        </div>
        <div>
          <label htmlFor={id('budget')} className={labelBase}>
            Project budget <span className="font-normal text-grey-ink">(optional)</span>
          </label>
          <select
            id={id('budget')}
            name="budget"
            value={values.budget}
            onChange={(e) => set('budget', e.target.value)}
            className={`${fieldBase} border-ink/15 hover:border-ink/35 appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23151719'%20stroke-width='2'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-12`}
          >
            <option value="">Prefer not to say</option>
            {BUDGET_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset aria-describedby={describedBy('services')} aria-invalid={!!err('services')}>
        <legend className={labelBase}>
          Services required <span aria-hidden="true" className="text-grey">*</span>
          <span className="ml-1 font-normal text-grey-ink">(select all that apply)</span>
        </legend>
        <div className="mt-1 flex flex-wrap gap-2.5">
          {SERVICE_OPTIONS.map((s, i) => {
            const checked = values.services.includes(s)
            return (
              <label
                key={s}
                className={`relative inline-flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink ${
                  checked ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white text-ink hover:border-ink/40'
                }`}
              >
                <input
                  type="checkbox"
                  name="services"
                  value={s}
                  data-field={i === 0 ? 'services' : undefined}
                  checked={checked}
                  onChange={() => toggleService(s)}
                  onBlur={() => blur('services')}
                  className="sr-only"
                />
                {checked && <Check className="h-3.5 w-3.5 text-sky" />}
                {s}
              </label>
            )
          })}
        </div>
        <ErrorMsg k="services" />
      </fieldset>

      <div>
        <label htmlFor={id('details')} className={labelBase}>
          Project details <span aria-hidden="true" className="text-grey">*</span>
        </label>
        <textarea
          id={id('details')}
          data-field="details"
          name="details"
          rows={6}
          required
          aria-required="true"
          aria-invalid={!!err('details')}
          aria-describedby={describedBy('details', id('details-hint'))}
          value={values.details}
          onChange={(e) => set('details', e.target.value)}
          onBlur={() => blur('details')}
          placeholder="Your goals, current website, timeline and anything else we should know."
          className={`${fieldBase} ${border('details')} resize-y`}
        />
        <p id={id('details-hint')} className="mt-2 text-xs text-grey-ink">
          {values.details.length}/5000 characters
        </p>
        <ErrorMsg k="details" />
      </div>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={values.company_website} onChange={(e) => set('company_website', e.target.value)} />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3.5">
          <input
            type="checkbox"
            data-field="consent"
            name="consent"
            checked={values.consent}
            onChange={(e) => set('consent', e.target.checked)}
            onBlur={() => blur('consent')}
            aria-invalid={!!err('consent')}
            aria-describedby={describedBy('consent')}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-ink/30 accent-[#15224D]"
          />
          <span className="text-sm leading-relaxed text-grey-ink">
            I agree that ASK Marketing may use the information I have provided to respond to my inquiry, as described in the{' '}
            <Link to="/privacy-policy/" className="font-medium text-ink underline decoration-sky decoration-2 underline-offset-2">
              Privacy Policy
            </Link>
            . <span aria-hidden="true" className="text-grey">*</span>
          </span>
        </label>
        <ErrorMsg k="consent" />
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status.kind === 'error' && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800">
            {status.message}
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status.kind === 'sending'}
        className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-ink px-10 text-sm font-bold tracking-[0.1em] text-white transition-all hover:bg-night disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status.kind === 'sending' ? 'SENDING…' : 'SEND INQUIRY'}
        <ArrowRight className="h-4 w-4 text-sky transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  )
}

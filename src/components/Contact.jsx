import { useState } from 'react'
import { MapPin, Send } from 'lucide-react'
import { content } from '../content/index.js'
import { Section } from './ui.jsx'
import { GitHubIcon, LinkedInIcon } from './icons.jsx'

// Field names must match the hidden static form in index.html, csm/index.html and fde/index.html.
const EMPTY = { name: '', email: '', company: '', message: '', 'bot-field': '' }

const inputClass =
  'w-full rounded-md border border-border bg-surface px-4 py-3 text-body-md text-ink focus:border-olive focus:outline-none'

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-body-sm font-semibold">
        {label}
      </label>
      {children}
    </div>
  )
}

export default function Contact() {
  const { profile } = content
  const [values, setValues] = useState(EMPTY)
  const [status, setStatus] = useState('idle')

  const update = (event) => setValues({ ...values, [event.target.name]: event.target.value })

  async function submit(event) {
    event.preventDefault()
    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...values }).toString(),
      })
      if (!response.ok) throw new Error(`Form submission failed with ${response.status}`)
      setValues(EMPTY)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" eyebrow={profile.contact.eyebrow} title={profile.contact.title}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-body-lg text-ink-muted">{profile.contact.lead}</p>
          <ul className="mt-8 space-y-4 text-body-md">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-olive">
                <LinkedInIcon className="size-4 text-olive" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-olive">
                <GitHubIcon className="size-4 text-olive" />
                GitHub
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-ink-muted">
              <MapPin aria-hidden="true" className="size-4 text-olive" />
              {profile.location} · {profile.workMode}
            </li>
          </ul>
        </div>

        <form
          name="contact"
          onSubmit={submit}
          aria-label={profile.contact.title}
          className="space-y-5 rounded-xl border border-border bg-surface p-6 md:p-8 lg:col-span-7"
        >
          <p className="hidden" aria-hidden="true">
            <label>
              Leave this field empty
              <input name="bot-field" tabIndex={-1} autoComplete="off" value={values['bot-field']} onChange={update} />
            </label>
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="contact-name" label="Name">
              <input id="contact-name" name="name" required autoComplete="name" value={values.name} onChange={update} className={inputClass} />
            </Field>
            <Field id="contact-email" label="Email">
              <input id="contact-email" name="email" type="email" required autoComplete="email" value={values.email} onChange={update} className={inputClass} />
            </Field>
          </div>
          <Field id="contact-company" label="Company (optional)">
            <input id="contact-company" name="company" autoComplete="organization" value={values.company} onChange={update} className={inputClass} />
          </Field>
          <Field id="contact-message" label="Message">
            <textarea id="contact-message" name="message" required rows={5} value={values.message} onChange={update} className={inputClass} />
          </Field>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-olive px-6 py-3 text-body-md font-semibold text-canvas transition-colors hover:bg-olive-deep disabled:opacity-60"
          >
            <Send aria-hidden="true" className="size-4" />
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" aria-live="polite" className="text-body-sm">
            {status === 'sent' && <span className="text-olive">Thanks — your message is on its way.</span>}
            {status === 'error' && (
              <span className="text-terracotta-ink">Something went wrong. Please try again or reach me on LinkedIn.</span>
            )}
          </p>
        </form>
      </div>
    </Section>
  )
}

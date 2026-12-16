import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Contact from './Contact.jsx'
import { getFacet } from '../content/index.js'

const THANKS = /your message is on its way/i
const ERROR = 'Something went wrong. Please try again in a moment.'
const VIEW = getFacet('csm')

function fillAndSend(container) {
  fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Ana' } })
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'ana@example.com' } })
  fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello Emilio' } })
  fireEvent.submit(container.querySelector('form'))
}

afterEach(() => vi.unstubAllGlobals())

describe('Contact', () => {
  it('posts the Netlify form and thanks the sender', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const { container } = render(<Contact view={VIEW} />)
    fillAndSend(container)
    expect(await screen.findByText(THANKS)).toBeInTheDocument()
    const [url, options] = fetchMock.mock.calls[0]
    expect(url).toBe('/')
    expect(options.method).toBe('POST')
    expect(options.body).toContain('form-name=contact')
    expect(options.body).toContain('message=Hello+Emilio')
  })

  it('shows an error and keeps what was typed when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    const { container } = render(<Contact view={VIEW} />)
    fillAndSend(container)
    expect(await screen.findByText(ERROR)).toBeInTheDocument()
    expect(screen.getByLabelText(/message/i)).toHaveValue('Hello Emilio')
  })

  it('treats a non-OK response (e.g. 404 on the dev server) as an error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))
    const { container } = render(<Contact view={VIEW} />)
    fillAndSend(container)
    expect(await screen.findByText(ERROR)).toBeInTheDocument()
  })

  it('offers no email or phone links', () => {
    const { container } = render(<Contact view={VIEW} />)
    expect(container.querySelector('a[href^="mailto:"], a[href^="tel:"]')).toBeNull()
  })
})

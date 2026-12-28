import { EMAIL } from './content.js'

/*
  Where enquiries go.
  Set VITE_LEADS_ENDPOINT (see .env.example) to a URL that accepts a JSON POST, such as a Flask
  route or a form service, and every form on the site posts its lead there.
  With no endpoint, the form opens an email to EMAIL for the visitor to send. Nothing is stored.
*/
const ENDPOINT = import.meta.env.VITE_LEADS_ENDPOINT

export async function sendLead(form, fields) {
  const lines = Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)
  const subject = [form, fields['Company name']].filter(Boolean).join(': ')
  const body = lines.join('\n')
  const draft = `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`

  if (ENDPOINT) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ form, ...fields, page: window.location.href }),
      })
      if (res.ok) return { status: 'sent' }
    } catch { /* handled below */ }
    return { status: 'failed', draft }
  }
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return { status: 'draft', draft }
}

import { useState } from 'react'
import { sendLead } from '../leads.js'
import { Button } from './ui.jsx'

/** fields: [{ name, label, type?, options?, optional?, autoComplete?, wide? }]. Labels are the keys of the saved lead. */
export default function LeadForm({ form, fields, extra, button = 'Send Enquiry', children }) {
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const lead = { ...extra }
    fields.forEach((f) => { lead[f.label] = data.get(f.name) })
    setBusy(true)
    setResult(await sendLead(form, lead))
    setBusy(false)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.draft)
      setCopied('Copied')
    } catch {
      setCopied('Select the message above to copy it')
    }
  }

  if (result?.status === 'sent') {
    return <div className="result" role="status"><h3>Enquiry sent</h3><p>Thank you. We’ll reply to the email address you gave.</p></div>
  }
  return (
    <>
      {/* Kept mounted so "Edit" brings the answers back. */}
      <form className="form" onSubmit={submit} hidden={!!result}>
        {children}
        {fields.map((f) => (
          <label key={f.name} className={f.wide ? 'full' : undefined}>
            <span>{f.label}{f.optional && ' (optional)'}</span>
            {f.options ? (
              <select name={f.name} id={`f-${f.name}`} required={!f.optional} defaultValue="">
                <option value="" disabled>Choose one</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea name={f.name} id={`f-${f.name}`} rows="4" required={!f.optional} />
            ) : (
              <input name={f.name} id={`f-${f.name}`} type={f.type ?? 'text'} autoComplete={f.autoComplete} required={!f.optional} />
            )}
          </label>
        ))}
        <Button variant="black" type="submit" disabled={busy}>{busy ? 'Sending' : button}</Button>
      </form>
      {result && (
        <div className="result">
          <p role="status">
            {result.status === 'failed'
              ? 'This could not be sent. Copy the message and email it to us instead.'
              : 'Your email app should open with this message, ready to send. If it doesn’t, copy the message and email it to us.'}
          </p>
          <pre tabIndex="0">{result.draft}</pre>
          <div className="btn-row">
            <Button variant="black" arrow={false} onClick={copy}>Copy message</Button>
            <Button variant="outline" arrow={false} onClick={() => { setResult(null); setCopied('') }}>Edit</Button>
          </div>
          <p role="status">{copied}</p>
        </div>
      )}
    </>
  )
}

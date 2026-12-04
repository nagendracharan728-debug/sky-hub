import { useState } from 'react'

const validate = v => {
  const e = {}
  if (v.name.trim().length < 3) e.name = 'Name must be at least 3 characters'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email'
  if (v.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
  return e
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = e => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next); setSent(false)
    if (Object.keys(errors).length) setErrors(validate(next))
  }
  const submit = e => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (!Object.keys(errs).length) { setSent(true); setValues({ name: '', email: '', message: '' }) }
  }

  return (
    <div className="page narrow">
      <h2>Contact</h2>
      <form onSubmit={submit} noValidate className="form">
        {['name', 'email'].map(f => (
          <div key={f}>
            <input name={f} value={values[f]} onChange={change} placeholder={f === 'name' ? 'Your name' : 'Your email'} />
            {errors[f] && <small className="error">{errors[f]}</small>}
          </div>
        ))}
        <div>
          <textarea name="message" rows="4" value={values.message} onChange={change} placeholder="Your message" />
          {errors.message && <small className="error">{errors.message}</small>}
        </div>
        <button className="btn">Send</button>
        {sent && <p className="success fade-in">✔ Message sent successfully!</p>}
      </form>
    </div>
  )
}

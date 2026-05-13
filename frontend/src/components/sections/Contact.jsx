import { useState } from 'react'
import { useProfile } from '../../hooks/useProfile'
import { submitContact } from '../../services/api'
import SectionHeader from '../ui/SectionHeader'
import Loader from '../ui/Loader'
import './Contact.css'

export default function Contact() {
  const { profile, loading } = useProfile()
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await submitContact(form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact section">
      <div className="section__inner section__inner--narrow">
        <SectionHeader
          title="Get In Touch"
          subtitle="Open to opportunities, collaborations, and interesting conversations"
        />

        {loading && <Loader />}

        {!loading && profile && (
          <div className="contact__body reveal">
            <p className="contact__blurb">
              Whether you have a project in mind, a question, or just want to say hi —
              my inbox is open. I'll get back to you as soon as I can.
            </p>

            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__row">
                <input
                  className="contact__input"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  className="contact__input"
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <textarea
                className="contact__input contact__textarea"
                name="message"
                placeholder="Your message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="btn btn--primary contact__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p className="contact__feedback contact__feedback--ok">
                  Message sent! I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="contact__feedback contact__feedback--err">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>

            <div className="contact__links">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="btn btn--outline contact__btn">
                  Email directly
                </a>
              )}
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn--outline contact__btn">
                  GitHub
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

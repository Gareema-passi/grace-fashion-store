'use client'
import { useState } from 'react'
import { LotusIcon } from '@/components/ui/GraceLogo'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero */}
      <section className="relative py-28 bg-hero-gradient overflow-hidden">
        <div className="absolute right-[-80px] bottom-[-40px] opacity-[0.05] pointer-events-none">
          <LotusIcon size={450} color="#C97A8A" />
        </div>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="section-subheading mb-4">Get in Touch</p>
          <h1 className="font-cormorant text-6xl font-light italic text-charcoal mb-4">
            Say hello to <em className="text-lotus-rose">Grace</em>
          </h1>
          <p className="font-jost text-sm text-charcoal-muted leading-relaxed">
            We&apos;d love to hear from you — styling questions, bulk orders, collaborations, or just a kind word.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16">
        {/* Contact info */}
        <div className="space-y-10">
          <div>
            <p className="section-subheading mb-6">Reach us directly</p>
            <div className="space-y-6">
              {[
                {
                  icon: <WhatsAppIcon />,
                  label: 'WhatsApp',
                  value: '+91 7717603707',
                  link: 'https://wa.me/917717603707',
                  note: 'Usually replies within 2 hours',
                },
                {
                  icon: <EmailIcon />,
                  label: 'Email',
                  value: 'hello@stylewithGrace.com',
                  link: 'mailto:hello@stylewithGrace.com',
                  note: 'Replies within 1 business day',
                },
                {
                  icon: <InstagramIcon />,
                  label: 'Instagram',
                  value: '@stylewithGrace',
                  link: 'https://instagram.com/stylewithGrace',
                  note: 'DMs open for styling queries',
                },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.link}
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 bg-ivory-pure border border-lotus-pink/20 hover:border-lotus-rose hover:shadow-card transition-all duration-300 group"
                >
                  <div className="w-10 h-10 bg-lotus-light rounded-full flex items-center justify-center shrink-0 text-lotus-rose group-hover:bg-lotus-rose group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted mb-0.5">{item.label}</p>
                    <p className="font-cormorant text-xl font-medium text-charcoal group-hover:text-lotus-rose transition-colors">{item.value}</p>
                    <p className="font-jost text-xs text-charcoal-muted mt-0.5">{item.note}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div className="bg-ivory-warm p-6 border-l-2 border-lotus-rose">
            <p className="font-jost text-xs tracking-[0.25em] uppercase text-lotus-rose mb-4">Business Hours</p>
            <div className="space-y-2 font-jost text-sm text-charcoal-light">
              <div className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="text-charcoal font-medium">10:00 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-charcoal font-medium">11:00 AM – 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-charcoal-muted">Closed</span>
              </div>
            </div>
            <p className="font-jost text-xs text-charcoal-muted mt-4 italic">All times in IST (Indian Standard Time)</p>
          </div>

          {/* FAQ teaser */}
          <div>
            <p className="font-jost text-xs tracking-[0.25em] uppercase text-charcoal mb-4">Frequently Asked</p>
            <div className="space-y-3">
              {[
                { q: 'Do you do custom orders?', a: 'Yes! WhatsApp us with your requirements and we\'ll get back within 24 hours.' },
                { q: 'What is your return policy?', a: '7-day returns on unworn, unaltered items with tags intact.' },
                { q: 'Do you ship internationally?', a: 'Currently India only. International shipping coming soon.' },
              ].map(item => (
                <div key={item.q} className="border-b border-lotus-pink/10 pb-3">
                  <p className="font-jost text-sm font-medium text-charcoal mb-1">{item.q}</p>
                  <p className="font-jost text-xs text-charcoal-muted leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="bg-ivory-pure shadow-card p-8 md:p-10">
          <p className="section-subheading mb-3">Send a message</p>
          <h2 className="font-cormorant text-3xl font-light text-charcoal mb-8">
            We&apos;re all ears
          </h2>

          {submitted ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-lotus-light rounded-full flex items-center justify-center mx-auto mb-5">
                <LotusIcon size={36} color="#C97A8A" />
              </div>
              <h3 className="font-cormorant text-2xl italic text-charcoal mb-3">Thank you!</h3>
              <p className="font-jost text-sm text-charcoal-muted">
                Your message has been received. We&apos;ll get back to you within 1 business day.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Garry Passi"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="garry@example.com"
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Subject</label>
                <select
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  className="input-field bg-white cursor-pointer"
                >
                  <option value="">Select a subject</option>
                  <option>Product Enquiry</option>
                  <option>Custom Order</option>
                  <option>Returns & Exchange</option>
                  <option>Sizing Help</option>
                  <option>Bulk / Corporate Orders</option>
                  <option>Collaboration</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="font-jost text-[10px] tracking-[0.25em] uppercase text-charcoal-muted block mb-2">Your Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what you need..."
                  className="input-field resize-none"
                />
              </div>
              <button onClick={handleSubmit} className="btn-primary w-full justify-center">
                Send Message
              </button>
              <p className="font-jost text-xs text-charcoal-muted text-center">
                Or reach us instantly on{' '}
                <a href="https://wa.me/919876543210" className="text-lotus-rose underline underline-offset-2">
                  WhatsApp
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

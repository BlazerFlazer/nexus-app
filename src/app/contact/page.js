'use client';

import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <div className="grid md:grid-cols-2 gap-16">

        {/* Left */}
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="font-mono text-xs opacity-40 uppercase tracking-widest">Get in touch</div>
            <h1 className="text-5xl font-black">Contact.</h1>
            <p className="opacity-50 leading-relaxed">
              Have a project idea? Want to collaborate? Or just want to say hi?
              We respond within 24 hours.
            </p>
          </div>

          <div className="space-y-6">
            {[
              { label: 'Email', value: 'hello@nexus.dev', icon: '✉️' },
              { label: 'Location', value: 'Tashkent, UZ / Remote', icon: '📍' },
              { label: 'Status', value: 'Open to projects', icon: '✅' },
            ].map(({ label, value, icon }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center border rounded-sm text-lg flex-shrink-0"
                  style={{ borderColor: 'var(--border)' }}>
                  {icon}
                </div>
                <div>
                  <div className="font-mono text-xs opacity-40 uppercase tracking-widest">{label}</div>
                  <div className="font-medium">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="border rounded-sm p-8" style={{ borderColor: 'var(--border)' }}>
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="text-5xl">✓</div>
              <h3 className="font-mono font-bold">Message sent.</h3>
              <p className="opacity-50 text-sm">We'll get back to you within 24 hours.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                className="font-mono text-sm opacity-50 hover:opacity-100 transition-opacity mt-4">
                Send another →
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="font-mono text-xs opacity-30 mb-6">
                $ compose-message --secure
              </div>

              {[
                { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                { key: 'subject', label: 'Subject', type: 'text', placeholder: 'What\'s this about?' },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key} className="space-y-1">
                  <label className="font-mono text-xs opacity-50 uppercase tracking-widest">{label}</label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 text-sm bg-transparent border rounded-sm outline-none"
                    style={{ borderColor: 'var(--border)', color: 'var(--fg)' }}
                  />
                </div>
              ))}

              <div className="space-y-1">
                <label className="font-mono text-xs opacity-50 uppercase tracking-widest">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 text-sm bg-transparent border rounded-sm outline-none resize-none"
                  style={{ borderColor: 'var(--border)', color: 'var(--fg)' }}
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-3 font-mono text-sm font-bold rounded-sm transition-opacity hover:opacity-70 disabled:opacity-40"
                style={{ background: 'var(--fg)', color: 'var(--bg)' }}
              >
                {loading ? 'Sending...' : 'Send Message →'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

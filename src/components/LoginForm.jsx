'use client';

import { useState } from 'react';

export default function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email.includes('@')) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Min 6 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 1500);
  };

  if (success) {
    return (
      <div className="text-center space-y-4 py-8">
        <div className="text-4xl">✓</div>
        <p className="font-mono text-sm opacity-60">Access granted. Welcome back.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
  
      <div className="font-mono text-xs opacity-30 space-y-1">
        <div>$ nexus-auth --init</div>
        <div>Establishing secure connection<span className="blink">_</span></div>
      </div>

      <div className="space-y-4">
        {/* Email registration */}
        <div className="space-y-1">
          <label className="font-mono text-xs opacity-50 uppercase tracking-widest">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@nexus.dev"
            className="w-full px-4 py-3 font-mono text-sm bg-transparent border rounded-sm outline-none transition-all focus:opacity-100"
            style={{
              borderColor: errors.email ? '#ef4444' : 'var(--border)',
              color: 'var(--fg)',
            }}
          />
          {errors.email && <p className="text-red-500 font-mono text-xs">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="font-mono text-xs opacity-50 uppercase tracking-widest">Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            className="w-full px-4 py-3 font-mono text-sm bg-transparent border rounded-sm outline-none"
            style={{
              borderColor: errors.password ? '#ef4444' : 'var(--border)',
              color: 'var(--fg)',
            }}
          />
          {errors.password && <p className="text-red-500 font-mono text-xs">{errors.password}</p>}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 font-mono text-sm font-bold rounded-sm transition-opacity hover:opacity-70 disabled:opacity-40 mt-2"
          style={{ background: 'var(--fg)', color: 'var(--bg)' }}
        >
          {loading ? 'Authenticating...' : 'Login →'}
        </button>

        <p className="text-center font-mono text-xs opacity-30">
          No account? <a href="/contact" className="underline opacity-70">Request access</a>
        </p>
      </div>
    </div>
  );
}

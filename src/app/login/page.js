import LoginForm from '../../components/LoginForm';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 grid-bg">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="border rounded-sm p-8 space-y-8"
          style={{ borderColor: 'var(--border)', background: 'var(--glass)', backdropFilter: 'blur(20px)' }}>

          {/* Header */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-sm flex items-center justify-center text-xs font-bold"
                style={{ background: 'var(--fg)', color: 'var(--bg)' }}>
                N
              </span>
              <span className="font-mono font-bold">NEXUS</span>
            </div>
            <h1 className="text-2xl font-black">Welcome back.</h1>
            <p className="text-sm opacity-50">Sign in to your account to continue.</p>
          </div>

          <LoginForm />
        </div>

        <p className="text-center font-mono text-xs opacity-20 mt-6">
          Protected by NEXUS security protocols
        </p>
      </div>
    </div>
  );
}

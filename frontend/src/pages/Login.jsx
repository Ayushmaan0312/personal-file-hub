import React, { useState } from 'react';
import { Cloud, Check, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/Toasts/ToastContext';
import mikuLogo from '../assets/miku-logo.png';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const { login, loading } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanUser = username.trim();
    if (!cleanUser || !password) {
      setFormError('Please enter both username and password.');
      return;
    }

    setFormError('');
    const result = await login(cleanUser, password);
    if (result.success) {
      showToast('Welcome back! Successfully signed in.', 'success');
    } else {
      setFormError(result.error || 'Invalid username or password.');
      showToast(result.error || 'Login failed', 'error');
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 bg-[#060910] overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#10242d_0,#090e17_40%,#060910_75%)] pointer-events-none" />
      <div className="absolute top-[12%] left-[15%] w-96 h-96 bg-hub-cyan/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[12%] w-96 h-96 bg-hub-violet/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Centered Login Card */}
      <div className="relative z-10 w-full max-w-[390px] p-8 md:p-9 rounded-2xl bg-[#0c131e]/90 border border-[#253747] shadow-glow-card backdrop-blur-xl animate-modal-enter flex flex-col items-center">
        {/* Subtle top cyan border highlight line */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-hub-cyan to-transparent opacity-80" />

        {/* Miku / Personal File Hub Logo */}
        <div className="h-36 flex items-center justify-center mb-1">
          <img
            src={mikuLogo}
            alt="Personal File Hub logo"
            className="w-52 h-36 object-contain drop-shadow-[0_0_20px_rgba(54,216,219,0.28)]"
          />
        </div>

        {/* Headings */}
        <h1 className="text-2xl font-bold tracking-tight text-white text-center">
          Welcome back
        </h1>
        <p className="text-xs text-hub-muted text-center mt-1 mb-6">
          Sign in to your private cloud workspace
        </p>

        {/* Error message */}
        {formError && (
          <div className="w-full mb-4 px-3 py-2 rounded-lg bg-hub-danger/10 border border-hub-danger/30 text-hub-danger text-xs flex items-center gap-2">
            <AlertCircle size={14} className="shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="username"
              className="text-[9px] font-bold tracking-[0.14em] text-hub-muted uppercase"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              disabled={loading}
              className="w-full h-10 px-3.5 rounded-lg bg-[#070c13] border border-hub-line text-xs text-white placeholder:text-hub-subtle outline-none focus:border-hub-cyan focus:ring-1 focus:ring-hub-cyan/25 transition-all disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-[9px] font-bold tracking-[0.14em] text-hub-muted uppercase"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              disabled={loading}
              className="w-full h-10 px-3.5 rounded-lg bg-[#070c13] border border-hub-line text-xs text-white placeholder:text-hub-subtle outline-none focus:border-hub-cyan focus:ring-1 focus:ring-hub-cyan/25 transition-all tracking-wider disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 mt-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 bg-hub-cyan hover:bg-hub-cyan-bright text-[#021417] shadow-glow-cyan transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <Cloud size={15} />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        {/* Secure sync badge */}
        <div className="mt-6 flex items-center gap-2 text-[10px] text-hub-subtle">
          <div className="w-4 h-4 rounded-full bg-hub-cyan-soft border border-[#26545b] flex items-center justify-center text-hub-cyan">
            <Check size={10} strokeWidth={3} />
          </div>
          <span>Private and securely synced</span>
        </div>
      </div>

      {/* Bottom Footer */}
      <footer className="absolute bottom-5 flex flex-col items-center gap-1.5 text-center pointer-events-none">
        <span className="text-[9px] font-bold tracking-[0.18em] text-[#35475a] uppercase">
          PERSONAL FILE HUB · PRIVATE CLOUD
        </span>
        <span className="text-[11px] text-hub-muted font-medium tracking-wide">
          Created by <span className="text-hub-cyan font-semibold">Ayushmaan</span>
        </span>
      </footer>
    </div>
  );
}

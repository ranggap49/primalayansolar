import React, { useState } from 'react';
import { ArrowLeft, Lock, UserCheck } from 'lucide-react';

interface AdminAuthGateProps {
  onAuthenticated: (token: string, username: string) => void;
  onCancel: () => void;
}

export const AdminAuthGate: React.FC<AdminAuthGateProps> = ({
  onAuthenticated,
  onCancel
}) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Masukkan username dan password Admin CMS.');
      return;
    }

    setIsSubmitting(true);
    try {
      const resp = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password
        })
      });
      const data = (await resp.json().catch(() => null)) as
        | { ok?: boolean; token?: string; username?: string; error?: string }
        | null;

      if (!resp.ok || !data?.ok || !data.token) {
        setErrorMsg(data?.error || 'Username atau password Admin CMS salah.');
        return;
      }

      const signedInUsername = data.username || username.trim().toLowerCase();
      setPassword('');
      onAuthenticated(data.token, signedInUsername);
    } catch {
      setErrorMsg('Koneksi ke server gagal. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-100 dark:bg-[#070D1A] flex items-center justify-center p-6 transition-colors duration-200"
      data-testid="admin-auth-gate"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-7 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Login Admin CMS
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Prima Solar Energi — PT. Primalayan Citra Mandiri
              </p>
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
          <UserCheck className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <span>
            Halaman pengelolaan konten internal PT. Primalayan Citra Mandiri. Masukkan kredensial administrator Anda untuk masuk.
          </span>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-200 font-medium"
            >
              {errorMsg}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-login-username"
              className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
            >
              Username Admin *
            </label>
            <input
              id="admin-login-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username admin"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-login-password"
              className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
            >
              Password Admin *
            </label>
            <input
              id="admin-login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password admin"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm transition-colors cursor-pointer"
          >
            {isSubmitting ? 'Memverifikasi...' : 'Masuk ke Admin CMS'}
          </button>
        </form>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-center">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Website Publik</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { User } from '../types';
import { Sprout, Phone, Lock, ArrowRight, Loader2, ShieldCheck, Eye, EyeOff } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToRegister: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateToRegister,
}) => {
  const { t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (loginPhone: string, loginPass: string) => {
    setError('');
    if (!loginPhone || !loginPass) {
      setError(t('fillAllFields'));
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: loginPhone, password: loginPass }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Login failed. Please check your credentials.');
      }

      // Store JWT token for persistent authenticated session
      if (data.token) {
        localStorage.setItem('rythu_jwt_token', data.token);
      }

      const loggedInUser: User = {
        id: data.user.id,
        name: data.user.name,
        phone: data.user.phone,
        role: data.user.role,
        location: data.user.location || data.user.district || 'Andhra Pradesh',
        district: data.user.district,
        businessName: data.user.businessName,
        token: data.token,
      };

      onLoginSuccess(loggedInUser);
    } catch (err: any) {
      setError(err.message || 'Network error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLogin(phone, password);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#173a2d]">
      {/* Scenic Sunset Farm Landscape Background */}
      <img
        src="/images/village_land_prep.jpg"
        alt="Golden sunset farmland background"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
      />
      {/* Warm Golden Sunset Horizon & Soft Depth Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 24%, rgba(247, 195, 95, 0.36) 0%, rgba(23, 58, 45, 0.42) 52%, rgba(15, 34, 26, 0.72) 100%)',
        }}
      />

      {/* Frosted Glassmorphism Card */}
      <div className="max-w-md w-full rounded-3xl backdrop-blur-xl bg-white/16 border border-white/35 shadow-[0_24px_64px_rgba(0,0,0,0.38)] p-8 sm:p-9 space-y-6 relative z-10 text-white">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-white/20 border border-white/40 text-white flex items-center justify-center mx-auto shadow-md backdrop-blur-xs">
            <Sprout className="w-6 h-6 text-[#8ce97f]" />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-xs">
            {t('loginTitle')}
          </h2>
          <p className="text-xs text-white/85 flex items-center justify-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8ce97f]" />
            <span>Secure JWT Authentication</span>
          </p>
        </div>

        {error && (
          <div className="p-3 text-xs bg-rose-950/60 border border-rose-300/50 text-rose-100 rounded-xl backdrop-blur-xs">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-white/90 mb-1.5 pl-1">
              {t('phone')}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-white/85 absolute left-3.5 top-3.5" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('enterPhonePlaceholder')}
                disabled={loading}
                className="w-full pl-10 pr-4 py-3 bg-white/14 border border-white/45 rounded-xl text-sm text-white placeholder:text-white/70 focus:bg-white/22 focus:border-white focus:ring-2 focus:ring-[#7ce06e]/50 transition-all outline-hidden disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-white/90 mb-1.5 pl-1">
              {t('password')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-white/85 absolute left-3.5 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('enterPasswordPlaceholder')}
                disabled={loading}
                className="w-full pl-10 pr-10 py-3 bg-white/14 border border-white/45 rounded-xl text-sm text-white placeholder:text-white/70 focus:bg-white/22 focus:border-white focus:ring-2 focus:ring-[#7ce06e]/50 transition-all outline-hidden disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-white/75 hover:text-white transition-colors cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-[#6bd15e] via-[#49a760] to-[#34884b] hover:from-[#5ec451] hover:to-[#2b743f] disabled:opacity-60 text-white font-extrabold rounded-xl text-sm shadow-lg shadow-black/25 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>{t('login')}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-white/25 text-center text-xs text-white/90">
          <span>{t('dontHaveAccount')} </span>
          <button
            onClick={onNavigateToRegister}
            className="font-extrabold text-[#7ce06e] hover:text-[#a2f396] hover:underline cursor-pointer"
          >
            {t('register')}
          </button>
        </div>
      </div>
    </div>
  );
};

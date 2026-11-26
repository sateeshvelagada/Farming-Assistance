import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { User } from '../types';
import { Sprout, Phone, Lock, MapPin, User as UserIcon, ArrowRight, Loader2, ShieldCheck, CheckCircle2, Eye, EyeOff } from 'lucide-react';

interface RegisterPageProps {
  onRegisterSuccess: (user: User) => void;
  onNavigateToLogin: () => void;
}

const ANDHRA_TELANGANA_DISTRICTS = [
  'Guntur', 'Krishna', 'East Godavari', 'West Godavari', 'Kurnool',
  'Anantapur', 'Prakasam', 'Chittoor', 'Kadapa', 'Visakhapatnam',
  'Nellore', 'Srikakulam', 'Vizianagaram', 'Warangal', 'Nizamabad',
  'Karimnagar', 'Khammam', 'Nalgonda', 'Adilabad', 'Rangareddy', 'Medak'
];

export const RegisterPage: React.FC<RegisterPageProps> = ({
  onRegisterSuccess,
  onNavigateToLogin,
}) => {
  const { t, language } = useLanguage();
  const isTe = language === 'te';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Guntur');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Success state: show confirmation message and require manual login
  const [isSuccess, setIsSuccess] = useState(false);
  const [registeredPhone, setRegisteredPhone] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !password || !confirmPassword || !location) {
      setError(t('fillAllFields'));
      return;
    }

    const cleanPhone = phone.trim().replace(/[\s-]/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError(t('passwordsDoNotMatch'));
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          password,
          user_role: 'farmer',
          district: location,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Registration failed. Please try again.');
      }

      // DO NOT automatically log in or open the website.
      // Show explicit success screen with Login button below.
      setRegisteredPhone(cleanPhone);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || 'An error occurred during account creation.');
    } finally {
      setLoading(false);
    }
  };

  // Shared Scenic Sunset Landscape Backdrop
  const BackgroundBackdrop = (
    <>
      <img
        src="/images/village_land_prep.jpg"
        alt="Golden sunset farmland background"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 24%, rgba(247, 195, 95, 0.36) 0%, rgba(23, 58, 45, 0.42) 52%, rgba(15, 34, 26, 0.72) 100%)',
        }}
      />
    </>
  );

  // SUCCESS STATE SCREEN
  if (isSuccess) {
    return (
      <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#173a2d]">
        {BackgroundBackdrop}
        <div className="max-w-md w-full rounded-3xl backdrop-blur-xl bg-white/16 border border-white/35 shadow-[0_24px_64px_rgba(0,0,0,0.38)] p-8 text-center space-y-6 animate-fadeIn relative z-10 text-white">
          <div className="w-16 h-16 rounded-full bg-[#49a760]/30 border border-white/40 text-[#8ce97f] flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white tracking-tight">
              {isTe ? 'ఖాతా విజయవంతంగా సృష్టించబడింది!' : 'Account Created Successfully!'}
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              {isTe
                ? `మీ మొబైల్ నంబర్ (+91 ${registeredPhone}) తో ఖాతా విజయవంతంగా నమోదైంది. వెబ్‌సైట్‌లోకి ప్రవేశించడానికి దయచేసి క్రింది లాగిన్ బటన్‌ను క్లిక్ చేసి మీ వివరాలను నమోదు చేయండి.`
                : `Your account has been registered with mobile number +91 ${registeredPhone}. Please click below to log in with your credentials to access the platform.`}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/14 border border-white/30 text-xs text-white/95 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#8ce97f] shrink-0" />
            <span>
              {isTe
                ? 'లాగిన్ చేయడానికి మీ మొబైల్ నంబర్ & పాస్‌వర్డ్ ఉపయోగించండి'
                : 'Login with your registered mobile number & password'}
            </span>
          </div>

          <button
            onClick={onNavigateToLogin}
            className="w-full py-3.5 bg-gradient-to-r from-[#6bd15e] via-[#49a760] to-[#34884b] hover:from-[#5ec451] hover:to-[#2b743f] text-white font-black rounded-xl text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isTe ? 'లాగిన్ చేయడానికి ఇక్కడ క్లిక్ చేయండి' : 'Click Here to Login'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#173a2d]">
      {BackgroundBackdrop}

      {/* Frosted Glassmorphism Card */}
      <div className="max-w-md w-full rounded-3xl backdrop-blur-xl bg-white/16 border border-white/35 shadow-[0_24px_64px_rgba(0,0,0,0.38)] p-8 sm:p-9 space-y-5 relative z-10 text-white">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-white/20 border border-white/40 text-white flex items-center justify-center mx-auto shadow-md backdrop-blur-xs">
            <Sprout className="w-6 h-6 text-[#8ce97f]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-xs">
            {t('createAccountTitle')}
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

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-white/90 mb-1 pl-1">
              {t('fullName')}
            </label>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-white/85 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('enterNamePlaceholder')}
                disabled={loading}
                className="w-full pl-10 pr-4 py-2.5 bg-white/14 border border-white/45 rounded-xl text-sm text-white placeholder:text-white/70 focus:bg-white/22 focus:border-white focus:ring-2 focus:ring-[#7ce06e]/50 transition-all outline-hidden disabled:opacity-60"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-bold text-white/90 mb-1 pl-1">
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
                className="w-full pl-10 pr-4 py-2.5 bg-white/14 border border-white/45 rounded-xl text-sm text-white placeholder:text-white/70 focus:bg-white/22 focus:border-white focus:ring-2 focus:ring-[#7ce06e]/50 transition-all outline-hidden disabled:opacity-60"
              />
            </div>
          </div>

          {/* District / Location Selection List */}
          <div>
            <label className="block text-xs font-bold text-white/90 mb-1 pl-1">
              {t('location')}
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-white/85 absolute left-3.5 top-3.5 pointer-events-none" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                disabled={loading}
                className="w-full pl-10 pr-4 py-2.5 bg-white/14 border border-white/45 rounded-xl text-sm text-white focus:bg-white/22 focus:border-white focus:ring-2 focus:ring-[#7ce06e]/50 transition-all outline-hidden cursor-pointer disabled:opacity-60"
              >
                {ANDHRA_TELANGANA_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist} className="text-[#1f2c27] bg-white">
                    {dist}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-white/90 mb-1 pl-1">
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
                className="w-full pl-10 pr-10 py-2.5 bg-white/14 border border-white/45 rounded-xl text-sm text-white placeholder:text-white/70 focus:bg-white/22 focus:border-white focus:ring-2 focus:ring-[#7ce06e]/50 transition-all outline-hidden disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-white/75 hover:text-white transition-colors cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-bold text-white/90 mb-1 pl-1">
              {t('confirmPassword')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-white/85 absolute left-3.5 top-3.5" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t('confirmPasswordPlaceholder')}
                disabled={loading}
                className="w-full pl-10 pr-10 py-2.5 bg-white/14 border border-white/45 rounded-xl text-sm text-white placeholder:text-white/70 focus:bg-white/22 focus:border-white focus:ring-2 focus:ring-[#7ce06e]/50 transition-all outline-hidden disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 text-white/75 hover:text-white transition-colors cursor-pointer"
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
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
                <span>{t('register')}...</span>
              </>
            ) : (
              <>
                <span>{t('register')}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-white/25 text-center text-xs text-white/90">
          <span>{t('alreadyHaveAccount')} </span>
          <button
            onClick={onNavigateToLogin}
            className="font-extrabold text-[#7ce06e] hover:text-[#a2f396] hover:underline cursor-pointer"
          >
            {t('login')}
          </button>
        </div>
      </div>
    </div>
  );
};

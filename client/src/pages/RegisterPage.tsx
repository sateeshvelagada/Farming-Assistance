import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { User, UserRole } from '../types';
import { Sprout, Phone, Lock, MapPin, User as UserIcon, ArrowRight, Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';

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

  // SUCCESS STATE SCREEN
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-emerald-100 p-8 text-center space-y-6 animate-fadeIn">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {isTe ? 'ఖాతా విజయవంతంగా సృష్టించబడింది!' : 'Account Created Successfully!'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {isTe
                ? `మీ మొబైల్ నంబర్ (+91 ${registeredPhone}) తో ఖాతా విజయవంతంగా నమోదైంది. వెబ్‌సైట్‌లోకి ప్రవేశించడానికి దయచేసి క్రింది లాగిన్ బటన్‌ను క్లిక్ చేసి మీ వివరాలను నమోదు చేయండి.`
                : `Your account has been registered with mobile number +91 ${registeredPhone}. Please click below to log in with your credentials to access the platform.`}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {isTe
                ? 'లాగిన్ చేయడానికి మీ మొబైల్ నంబర్ & పాస్‌వర్డ్ ఉపయోగించండి'
                : 'Login with your registered mobile number & password'}
            </span>
          </div>

          <button
            onClick={onNavigateToLogin}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg"
          >
            <span>{isTe ? 'లాగిన్ చేయడానికి ఇక్కడ క్లిక్ చేయండి' : 'Click Here to Login'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-emerald-100 p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('createAccountTitle')}
          </h2>
          <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secure JWT Authentication</span>
          </p>
        </div>

        {error && (
          <div className="p-3 text-xs bg-rose-50 border border-rose-200 text-rose-700 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('fullName')}
            </label>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('enterNamePlaceholder')}
                disabled={loading}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-hidden disabled:opacity-60"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('phone')}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('enterPhonePlaceholder')}
                disabled={loading}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-hidden disabled:opacity-60"
              />
            </div>
          </div>

          {/* District / Location Selection List */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('location')}
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                disabled={loading}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-hidden cursor-pointer disabled:opacity-60"
              >
                {ANDHRA_TELANGANA_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('password')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('enterPasswordPlaceholder')}
                disabled={loading}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-hidden disabled:opacity-60"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('confirmPassword')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t('confirmPasswordPlaceholder')}
                disabled={loading}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-hidden disabled:opacity-60"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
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

        <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
          <span>{t('alreadyHaveAccount')} </span>
          <button
            onClick={onNavigateToLogin}
            className="font-bold text-emerald-700 hover:underline cursor-pointer"
          >
            {t('login')}
          </button>
        </div>

      </div>
    </div>
  );
};

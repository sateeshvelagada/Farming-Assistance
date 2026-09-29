import React from 'react';
import {
  Sprout,
  TrendingUp,
  ShoppingBag,
  Store,
  BookOpen,
  ShieldAlert,
  Settings,
  X,
  ChevronRight,
  LogOut,
  Layers
} from 'lucide-react';
import { User } from '../types';

export type DashboardNavSection =
  | 'overview'
  | 'crop-selection-guide'
  | 'crop-market-sell'
  | 'crop-market-buy'
  | 'disease-fertilizer-hub'
  | 'marketplace-inventory'
  | 'settings';

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: DashboardNavSection;
  onSelectSection: (section: DashboardNavSection) => void;
  currentUser: User | null;
  onLogout: () => void;
  language: 'en' | 'te';
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  isOpen,
  onClose,
  activeSection,
  onSelectSection,
  currentUser,
  onLogout,
  language,
}) => {
  const isTe = language === 'te';

  const navItems: {
    id: DashboardNavSection;
    labelEn: string;
    labelTe: string;
    descriptionEn: string;
    descriptionTe: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[] = [
    {
      id: 'overview',
      labelEn: 'Overview',
      labelTe: 'సమీక్ష',
      descriptionEn: 'Cultivation progress & deals',
      descriptionTe: 'సాగు పురోగతి మరియు లావాదేవీలు',
      icon: Layers,
    },
    {
      id: 'crop-selection-guide',
      labelEn: 'Crop Selection & Guide',
      labelTe: 'పంట ఎంపిక & సాగు',
      descriptionEn: 'Crops, rates & farming guide',
      descriptionTe: 'పంటలు, ధరలు మరియు సాగు విధానం',
      icon: Sprout,
    },
    {
      id: 'crop-market-sell',
      labelEn: 'Sell Crops',
      labelTe: 'పంట అమ్మకాలు',
      descriptionEn: 'Buyer offers & market prices',
      descriptionTe: 'కొనుగోలుదారుల ఆఫర్లు & ధరలు',
      icon: Store,
    },
    {
      id: 'crop-market-buy',
      labelEn: 'Buy Crops',
      labelTe: 'పంట కొనుగోలు',
      descriptionEn: 'Post procurement demands',
      descriptionTe: 'కొనుగోలు ఆఫర్లు పోస్ట్ చేయండి',
      icon: ShoppingBag,
    },
    {
      id: 'disease-fertilizer-hub',
      labelEn: 'Disease & Remedies',
      labelTe: 'తెగుళ్ళ నివారణ',
      descriptionEn: 'Diagnosis & fertilizer stock',
      descriptionTe: 'తెగుళ్ళ గుర్తింపు & మందుల వివరాలు',
      icon: ShieldAlert,
    },
    {
      id: 'marketplace-inventory',
      labelEn: 'Fertilizer Store',
      labelTe: 'ఎరువుల విక్రయాలు',
      descriptionEn: 'List farm products & stock',
      descriptionTe: 'ఉత్పత్తులు & నిల్వల నిర్వహణ',
      icon: Sprout,
    },
    {
      id: 'settings',
      labelEn: 'Settings',
      labelTe: 'సెట్టింగ్‌లు',
      descriptionEn: 'Profile & preferences',
      descriptionTe: 'ప్రొఫైల్ & ప్రాధాన్యతలు',
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Backdrop overlay for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Drawer Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-white border-r border-slate-200 z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-emerald-800 to-teal-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <Sprout className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h2 className="font-extrabold text-base tracking-tight leading-none">
                {isTe ? 'రైతు వేదిక మెనూ' : 'Platform Menu'}
              </h2>
              <span className="text-xs text-emerald-200/90 mt-1 block">
                {currentUser?.name || (isTe ? 'రైతు మిత్రుడు' : 'Farmer Friend')}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Mini Card */}
        {currentUser && (
          <div className="p-4 bg-emerald-50/60 border-b border-emerald-100 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                {isTe ? 'ప్రాంతం / లొకేషన్' : 'Active District'}
              </span>
              <p className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                📍 {currentUser.location || 'Visakhapatnam'}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-200 text-emerald-900">
              {isTe ? 'యాక్టివ్' : 'Active'}
            </span>
          </div>
        )}

        {/* Navigation Item List */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin">
          <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {isTe ? 'ప్రధాన ఫీచర్లు' : 'Main Features'}
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectSection(item.id);
                  onClose();
                }}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 cursor-pointer group ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div
                  className={`p-2 rounded-lg shrink-0 mt-0.5 transition-colors ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-sm font-bold truncate ${
                        isSelected ? 'text-white' : 'text-slate-900 group-hover:text-emerald-900'
                      }`}
                    >
                      {isTe ? item.labelTe : item.labelEn}
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase ${
                          isSelected
                            ? 'bg-amber-300 text-slate-900'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs truncate mt-0.5 ${
                      isSelected ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {isTe ? item.descriptionTe : item.descriptionEn}
                  </p>
                </div>

                <ChevronRight
                  className={`w-4 h-4 self-center shrink-0 transition-transform ${
                    isSelected
                      ? 'text-white/80 translate-x-0.5'
                      : 'text-slate-300 group-hover:text-slate-600'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Footer Area */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2">
          <button
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 font-bold text-xs hover:bg-rose-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{isTe ? 'లాగౌట్ అవ్వండి' : 'Sign Out'}</span>
          </button>

          <p className="text-[10px] text-center text-slate-400">
            {isTe ? 'రైతుల కోసం తయారుచేయబడిన ఆధునిక వేదిక' : 'Designed for Farmers & Traders'}
          </p>
        </div>
      </aside>
    </>
  );
};

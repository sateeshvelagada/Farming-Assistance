import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ActiveFarmingCrop, BuyerRequirement, SellOfferDeal } from '../types';
import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  Sprout,
  Store,
  ArrowRight,
  X,
  AlertCircle,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';

export interface AppNotification {
  id: string;
  type: 'farming_step' | 'buyer_offer' | 'deal_update';
  titleEn: string;
  titleTe: string;
  messageEn: string;
  messageTe: string;
  timeAgoEn: string;
  timeAgoTe: string;
  isRead: boolean;
  priority: 'urgent' | 'normal';
  actionLabelEn?: string;
  actionLabelTe?: string;
  actionPayload?: {
    type: 'goto_farming_guide' | 'goto_market' | 'goto_deals';
    cropId?: string;
    varietyId?: string;
    stepIndex?: number;
  };
}

interface NotificationDropdownProps {
  activeCrops: ActiveFarmingCrop[];
  buyerRequirements: BuyerRequirement[];
  deals: SellOfferDeal[];
  district: string;
  onNavigateToGuide: (cropId: string, varietyId: string, stepIndex?: number) => void;
  onNavigateToMarket: () => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({
  activeCrops,
  buyerRequirements,
  deals,
  district,
  onNavigateToGuide,
  onNavigateToMarket,
}) => {
  const { language } = useLanguage();
  const isTe = language === 'te';
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'farming' | 'market'>('all');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Generate initial notifications dynamically from real state
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Build notifications
  const notifications: AppNotification[] = [];

  // 1. Farming step due notifications for active crops
  activeCrops.forEach((crop) => {
    const stepNum = crop.currentStepIndex + 1;
    notifications.push({
      id: `farming-step-${crop.id}-${stepNum}`,
      type: 'farming_step',
      titleEn: `${crop.cropNameEn} (${crop.varietyName}) - Step ${stepNum} Due`,
      titleTe: `${crop.cropNameTe} (${crop.varietyName}) - దశ ${stepNum} అమలు చేయాలి`,
      messageEn: `Stage ${stepNum} is active in your crop schedule. Inspect field conditions and follow recommended guidelines.`,
      messageTe: `మీ పంటలో దశ ${stepNum} సమయం ఆసన్నమైంది. క్షేత్రస్థాయి సిఫార్సులను పాటించండి.`,
      timeAgoEn: 'Today',
      timeAgoTe: 'ఈ రోజు',
      isRead: readIds.has(`farming-step-${crop.id}-${stepNum}`),
      priority: 'urgent',
      actionLabelEn: 'Open Step Guide',
      actionLabelTe: 'దశ వివరాలు చూడండి',
      actionPayload: {
        type: 'goto_farming_guide',
        cropId: crop.cropId,
        varietyId: crop.varietyId,
        stepIndex: crop.currentStepIndex,
      },
    });
  });

  // If no active crops, suggest starting one
  if (activeCrops.length === 0) {
    notifications.push({
      id: 'farming-reminder-start',
      type: 'farming_step',
      titleEn: 'Start Tracking Your Crop Cultivation',
      titleTe: 'మీ పంట సాగు ప్రణాళికను ప్రారంభించండి',
      messageEn: 'Choose a crop variety to receive automated stage-by-stage reminders and weather spray advisories.',
      messageTe: 'పంటను ఎంచుకుని దశలవారీ హెచ్చరికలు మరియు వాతావరణ సలహాలను పొందండి.',
      timeAgoEn: 'Active',
      timeAgoTe: 'యాక్టివ్',
      isRead: readIds.has('farming-reminder-start'),
      priority: 'normal',
      actionLabelEn: 'Select Crop',
      actionLabelTe: 'పంటను ఎంచుకోండి',
      actionPayload: {
        type: 'goto_farming_guide',
        cropId: 'rice',
        varietyId: 'rice_1001',
      },
    });
  }

  // 2. Buyer Requirements notifications
  const recentDemands = buyerRequirements.slice(0, 3);
  recentDemands.forEach((req) => {
    const notifId = `buyer-req-${req.id}`;
    notifications.push({
      id: notifId,
      type: 'buyer_offer',
      titleEn: `New Buyer Offer: ${req.cropNameEn} (${req.varietyName})`,
      titleTe: `కొత్త కొనుగోలు ఆఫర్: ${req.cropNameTe} (${req.varietyName})`,
      messageEn: `${req.buyerCompany || req.buyerName} in ${req.procurementDistrict} offers ₹${req.offeredPricePerQuintal.toLocaleString()}/Qtl for ${req.requiredQuantityQuintals} Quintals.`,
      messageTe: `${req.buyerCompany || req.buyerName} (${req.procurementDistrict}) క్వింటాలుకు ₹${req.offeredPricePerQuintal.toLocaleString()} చొప్పున ${req.requiredQuantityQuintals} క్వింటాళ్లు కోరుతున్నారు.`,
      timeAgoEn: '1h ago',
      timeAgoTe: '1 గం. క్రితం',
      isRead: readIds.has(notifId),
      priority: req.procurementDistrict.toLowerCase() === district.toLowerCase() ? 'urgent' : 'normal',
      actionLabelEn: 'View & Sell Crop',
      actionLabelTe: 'ధర చూసి విక్రయించండి',
      actionPayload: {
        type: 'goto_market',
      },
    });
  });

  // 3. Trade deals updates if any
  deals.slice(0, 2).forEach((deal) => {
    const notifId = `deal-${deal.id}`;
    notifications.push({
      id: notifId,
      type: 'deal_update',
      titleEn: `Deal In Progress: ${deal.cropName} (${deal.varietyName})`,
      titleTe: `ఒప్పందం పురోగతిలో ఉంది: ${deal.cropName}`,
      messageEn: `Offer for ${deal.agreedQuantityQuintals} Qtl at ₹${deal.offeredPricePerQuintal}/Qtl with ${deal.buyerCompany}.`,
      messageTe: `${deal.buyerCompany}తో ${deal.agreedQuantityQuintals} క్వింటాళ్లకు ₹${deal.offeredPricePerQuintal} ఒప్పంద వివరాలు.`,
      timeAgoEn: 'Recently',
      timeAgoTe: 'ఇటీవల',
      isRead: readIds.has(notifId),
      priority: 'normal',
      actionLabelEn: 'View Deal',
      actionLabelTe: 'ఒప్పందం చూడండి',
      actionPayload: {
        type: 'goto_market',
      },
    });
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'farming') return n.type === 'farming_step';
    if (activeTab === 'market') return n.type === 'buyer_offer' || n.type === 'deal_update';
    return true;
  });

  const markAllAsRead = () => {
    const allIds = new Set(notifications.map((n) => n.id));
    setReadIds(allIds);
  };

  const handleAction = (notif: AppNotification) => {
    // Mark as read
    setReadIds((prev) => new Set([...prev, notif.id]));
    setIsOpen(false);

    if (notif.actionPayload?.type === 'goto_farming_guide') {
      onNavigateToGuide(
        notif.actionPayload.cropId || 'rice',
        notif.actionPayload.varietyId || 'rice_1001',
        notif.actionPayload.stepIndex
      );
    } else if (notif.actionPayload?.type === 'goto_market' || notif.actionPayload?.type === 'goto_deals') {
      onNavigateToMarket();
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl border border-slate-200 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all cursor-pointer flex items-center justify-center"
        title={isTe ? 'నోటిఫికేషన్లు' : 'Notifications'}
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5 text-slate-700 hover:text-emerald-700 transition-colors" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-emerald-600 text-white font-bold text-[10px] rounded-full flex items-center justify-center ring-2 ring-white animate-bounce-short">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Popover Dropdown */}
      {isOpen && (
        <div className="fixed inset-x-2.5 top-16 sm:absolute sm:inset-auto sm:right-0 sm:mt-2 w-auto sm:w-96 max-h-[85vh] sm:max-h-[500px] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="p-3.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900">
                {isTe ? 'నోటిఫికేషన్లు' : 'Notifications & Alerts'}
              </span>
              {unreadCount > 0 && (
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  {unreadCount} {isTe ? 'కొత్తవి' : 'new'}
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{isTe ? 'అన్నీ చదివినట్లు గుర్తించు' : 'Mark all read'}</span>
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex border-b border-slate-100 bg-white px-3 pt-2 gap-1 text-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`pb-2 px-2.5 font-bold transition-all border-b-2 cursor-pointer ${
                activeTab === 'all'
                  ? 'border-emerald-600 text-emerald-800'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {isTe ? 'అన్నీ' : 'All'} ({notifications.length})
            </button>
            <button
              onClick={() => setActiveTab('farming')}
              className={`pb-2 px-2.5 font-bold transition-all border-b-2 cursor-pointer flex items-center gap-1 ${
                activeTab === 'farming'
                  ? 'border-emerald-600 text-emerald-800'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Sprout className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isTe ? 'సాగు దశలు' : 'Farming Steps'}</span>
            </button>
            <button
              onClick={() => setActiveTab('market')}
              className={`pb-2 px-2.5 font-bold transition-all border-b-2 cursor-pointer flex items-center gap-1 ${
                activeTab === 'market'
                  ? 'border-emerald-600 text-emerald-800'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Store className="w-3.5 h-3.5 text-blue-600" />
              <span>{isTe ? 'ఆఫర్లు' : 'Buyer Offers'}</span>
            </button>
          </div>

          {/* List of Notifications */}
          <div className="max-h-84 overflow-y-auto divide-y divide-slate-100">
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 space-y-1">
                <Check className="w-6 h-6 text-emerald-600 mx-auto" />
                <p className="font-semibold text-slate-700">
                  {isTe ? 'ప్రస్తుతానికి కొత్త నోటిఫికేషన్లు లేవు' : 'No notifications in this category'}
                </p>
                <p className="text-[11px] text-slate-400">
                  {isTe ? 'మీరు అన్ని పనులను పూర్తి చేశారు.' : 'You are all caught up.'}
                </p>
              </div>
            ) : (
              filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3.5 hover:bg-slate-50/80 transition-colors space-y-2 ${
                    !notif.isRead ? 'bg-emerald-50/30' : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        notif.type === 'farming_step'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {notif.type === 'farming_step' ? (
                        <Sprout className="w-4 h-4" />
                      ) : (
                        <Store className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 space-y-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4
                          className={`text-xs font-bold truncate ${
                            !notif.isRead ? 'text-slate-950' : 'text-slate-800'
                          }`}
                        >
                          {isTe ? notif.titleTe : notif.titleEn}
                        </h4>
                        <span className="text-[10px] text-slate-500 shrink-0 font-medium">
                          {isTe ? notif.timeAgoTe : notif.timeAgoEn}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {isTe ? notif.messageTe : notif.messageEn}
                      </p>

                      {notif.actionLabelEn && (
                        <div className="pt-1 flex items-center justify-between">
                          <button
                            onClick={() => handleAction(notif)}
                            className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{isTe ? notif.actionLabelTe : notif.actionLabelEn}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>

                          {!notif.isRead && (
                            <span className="w-2 h-2 rounded-full bg-emerald-600" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-center">
            <span className="text-[10px] font-semibold text-slate-600">
              {isTe
                ? '🌾 పంటలు మరియు ధరల మార్పులను ఎప్పటికప్పుడు తెలుసుకోండి'
                : '🌾 Real-time alerts for farming steps & mandi buyer rates'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

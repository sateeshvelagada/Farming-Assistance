import React, { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  WeatherData,
  getDistrictWeather,
  getDistrictHourlyForecast,
  getDistrict5DayForecast,
  MAP_DISTRICT_POINTS,
  DistrictMapPoint,
} from '../data/mockWeather';
import {
  CloudRain,
  Sun,
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  Layers,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';

interface WeatherMapVisualizationProps {
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
}

export const WeatherMapVisualization: React.FC<WeatherMapVisualizationProps> = ({
  selectedDistrict,
  onSelectDistrict,
}) => {
  const { language } = useLanguage();
  const isTe = language === 'te';

  // Layer mode: 'rain' | 'temp'
  const [activeLayer, setActiveLayer] = useState<'rain' | 'temp'>('rain');
  // Region filter: 'all' | 'Coastal Andhra' | 'Rayalaseema' | 'Telangana'
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('all');
  // Forecast view tab: 'hourly' | '5day'
  const [forecastTab, setForecastTab] = useState<'hourly' | '5day'>('hourly');
  // Hovered district tooltip
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictMapPoint | null>(null);

  // Weather data for currently selected district
  const currentWeather = useMemo(
    () => getDistrictWeather(selectedDistrict),
    [selectedDistrict]
  );
  const hourlyForecast = useMemo(
    () => getDistrictHourlyForecast(selectedDistrict),
    [selectedDistrict]
  );
  const fiveDayForecast = useMemo(
    () => getDistrict5DayForecast(selectedDistrict),
    [selectedDistrict]
  );

  // Helper for color coding based on active layer
  const getPointColor = (districtName: string) => {
    const w = getDistrictWeather(districtName);
    if (activeLayer === 'rain') {
      if (w.rainfallChance >= 70) return { bg: '#1d4ed8', border: '#1e40af', text: '#ffffff', badge: 'bg-blue-700 text-white' };
      if (w.rainfallChance >= 50) return { bg: '#2563eb', border: '#1d4ed8', text: '#ffffff', badge: 'bg-blue-600 text-white' };
      if (w.rainfallChance >= 30) return { bg: '#38bdf8', border: '#0284c7', text: '#0c4a6e', badge: 'bg-sky-400 text-sky-950' };
      return { bg: '#10b981', border: '#059669', text: '#ffffff', badge: 'bg-emerald-600 text-white' };
    } else {
      if (w.temperature >= 35) return { bg: '#dc2626', border: '#991b1b', text: '#ffffff', badge: 'bg-red-600 text-white' };
      if (w.temperature >= 33) return { bg: '#f97316', border: '#c2410c', text: '#ffffff', badge: 'bg-orange-500 text-white' };
      if (w.temperature >= 31) return { bg: '#eab308', border: '#a16207', text: '#713f12', badge: 'bg-amber-400 text-amber-950' };
      return { bg: '#10b981', border: '#059669', text: '#ffffff', badge: 'bg-emerald-600 text-white' };
    }
  };

  const getSprayWindowBadge = () => {
    if (currentWeather.rainfallChance >= 50) {
      return {
        labelEn: 'Avoid Spray Today',
        labelTe: 'ఈరోజు మందులు పిచికారీ చేయవద్దు',
        descEn: 'Rain will wash off pesticide & nutrients. High wastage risk.',
        descTe: 'వర్షం వలన మందులు కొట్టుకుపోయే ప్రమాదం ఉంది.',
        color: 'bg-rose-50 text-rose-800 border-rose-200',
        icon: <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />,
      };
    }
    if (currentWeather.humidity >= 75) {
      return {
        labelEn: 'Spray in Morning Only',
        labelTe: 'ఉదయం మాత్రమే పిచికారీ చేయండి',
        descEn: 'High humidity. Spray before 9:00 AM with proper stick-agent.',
        descTe: 'అధిక తేమ ఉన్నందున ఉదయం 9 గంటల లోపే పిచికారీ చేయండి.',
        color: 'bg-amber-50 text-amber-800 border-amber-200',
        icon: <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />,
      };
    }
    return {
      labelEn: 'Optimal Spray Window',
      labelTe: 'మందుల పిచికారీకి అనుకూలం',
      descEn: 'Clear conditions and calm winds ensure maximum absorption.',
      descTe: 'శాంతమైన గాలి మరియు పొడి వాతావరణం. మందులు బాగా పనిచేస్తాయి.',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />,
    };
  };

  const sprayBadge = getSprayWindowBadge();

  return (
    <div className="space-y-4 pt-1">
      {/* Top Controls: Layer Switch & Region Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/90 p-2.5 sm:p-3 rounded-xl border border-slate-200/80">
        {/* Layer Selector */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider hidden sm:inline mr-1">
            {isTe ? 'పటం లేయర్:' : 'Map Layer:'}
          </span>
          <div className="flex items-center bg-white p-0.5 rounded-lg border border-slate-200 shadow-2xs">
            <button
              onClick={() => setActiveLayer('rain')}
              className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLayer === 'rain'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CloudRain className="w-3.5 h-3.5" />
              <span>{isTe ? 'వర్షపాతం' : 'Rainfall Radar'}</span>
            </button>
            <button
              onClick={() => setActiveLayer('temp')}
              className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLayer === 'temp'
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Thermometer className="w-3.5 h-3.5" />
              <span>{isTe ? 'ఉష్ణోగ్రత' : 'Temperature'}</span>
            </button>
          </div>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 text-xs scrollbar-none">
          {[
            { id: 'all', en: 'All Regions', te: 'అన్ని ప్రాంతాలు' },
            { id: 'Coastal Andhra', en: 'Coastal AP', te: 'కోస్తా' },
            { id: 'Rayalaseema', en: 'Rayalaseema', te: 'రాయలసీమ' },
            { id: 'Telangana', en: 'Telangana', te: 'తెలంగాణ' },
          ].map((reg) => (
            <button
              key={reg.id}
              onClick={() => setSelectedRegionFilter(reg.id)}
              className={`px-2.5 py-1 rounded-lg font-bold text-[11px] whitespace-nowrap transition-all cursor-pointer ${
                selectedRegionFilter === reg.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {isTe ? reg.te : reg.en}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Interactive Map (Left) & Hyper-Local Forecast (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Interactive Map Visualizer Canvas (7 cols on lg) */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-4 text-white relative overflow-hidden border border-slate-800 shadow-inner flex flex-col justify-between">
          {/* Map Header Overlay */}
          <div className="flex items-center justify-between z-10 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-bold tracking-wide text-slate-300">
                {isTe ? 'ప్రాంతాన్ని ఎంచుకోండి' : 'Interactive Agro-Climatic Map'}
              </span>
            </div>

            {/* Scale Indicator */}
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-md border border-slate-700">
              <span>{activeLayer === 'rain' ? 'Rain Chance:' : 'Temp:'}</span>
              {activeLayer === 'rain' ? (
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="<30%" />
                  <span className="w-2 h-2 rounded-full bg-sky-400" title="30-50%" />
                  <span className="w-2 h-2 rounded-full bg-blue-600" title="50-70%" />
                  <span className="w-2 h-2 rounded-full bg-blue-800" title=">70%" />
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="<31°C" />
                  <span className="w-2 h-2 rounded-full bg-amber-400" title="31-33°C" />
                  <span className="w-2 h-2 rounded-full bg-orange-500" title="34-35°C" />
                  <span className="w-2 h-2 rounded-full bg-red-600" title=">35°C" />
                </div>
              )}
            </div>
          </div>

          {/* SVG Map Canvas */}
          <div className="relative w-full aspect-4/3 min-h-[250px] sm:min-h-[320px] max-h-[440px] flex items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 650 500"
              className="w-full h-full select-none"
              style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))' }}
            >
              <defs>
                {/* Subtle Grid Pattern */}
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                </pattern>
                {/* Coastal Wave Pattern */}
                <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#0369a1" stopOpacity="0.25" />
                </linearGradient>
                {/* Coastal Glow */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background Grid */}
              <rect width="650" height="500" fill="url(#grid)" />

              {/* Bay of Bengal / Coast Line Indicator */}
              <path
                d="M 460 70 Q 560 130 590 200 T 520 320 T 430 400 T 360 480"
                fill="none"
                stroke="rgba(56, 189, 248, 0.2)"
                strokeWidth="3"
                strokeDasharray="4 6"
              />
              <text x="540" y="320" fill="rgba(56, 189, 248, 0.35)" fontSize="11" fontWeight="bold" letterSpacing="2">
                BAY OF BENGAL (బంగాళాఖాతం)
              </text>

              {/* Generalized Agro-climatic Zone Contours */}
              {/* 1. Telangana Plateau Contour */}
              <path
                d="M 120 100 Q 210 40 280 80 T 360 200 T 260 280 T 140 240 Z"
                fill="rgba(51, 65, 85, 0.35)"
                stroke="rgba(148, 163, 184, 0.2)"
                strokeWidth="1.5"
              />
              <text x="180" y="170" fill="rgba(148, 163, 184, 0.25)" fontSize="13" fontWeight="bold" letterSpacing="3">
                TELANGANA
              </text>

              {/* 2. Coastal Andhra Fertile Belt Contour */}
              <path
                d="M 370 200 Q 480 140 570 120 T 490 260 T 390 320 T 290 370 T 340 280 Z"
                fill="rgba(16, 185, 129, 0.08)"
                stroke="rgba(16, 185, 129, 0.2)"
                strokeWidth="1.5"
              />
              <text x="410" y="310" fill="rgba(16, 185, 129, 0.25)" fontSize="13" fontWeight="bold" letterSpacing="3">
                COASTAL ANDHRA
              </text>

              {/* 3. Rayalaseema Plateau Contour */}
              <path
                d="M 120 280 Q 240 290 280 370 T 260 470 T 170 450 T 90 370 Z"
                fill="rgba(245, 158, 11, 0.06)"
                stroke="rgba(245, 158, 11, 0.2)"
                strokeWidth="1.5"
              />
              <text x="145" y="380" fill="rgba(245, 158, 11, 0.2)" fontSize="12" fontWeight="bold" letterSpacing="3">
                RAYALASEEMA
              </text>

              {/* District Points with Live Weather Readings */}
              {MAP_DISTRICT_POINTS.map((pt) => {
                const isSelected = selectedDistrict.toLowerCase() === pt.id.toLowerCase();
                const isFiltered = selectedRegionFilter === 'all' || selectedRegionFilter === pt.region;
                const weather = getDistrictWeather(pt.id);
                const color = getPointColor(pt.id);
                const metricValue =
                  activeLayer === 'rain' ? `${weather.rainfallChance}%` : `${weather.temperature}°C`;

                if (!isFiltered) return null;

                return (
                  <g
                    key={pt.id}
                    onClick={() => onSelectDistrict(pt.id)}
                    onMouseEnter={() => setHoveredDistrict(pt)}
                    onMouseLeave={() => setHoveredDistrict(null)}
                    className="cursor-pointer transition-transform duration-200"
                    style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
                  >
                    {/* Pulsing ring for selected district */}
                    {isSelected && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="24"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="2.5"
                        className="animate-ping opacity-75"
                      />
                    )}

                    {/* Target Halo for selected district */}
                    {isSelected && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="18"
                        fill="rgba(52, 211, 153, 0.25)"
                        stroke="#10b981"
                        strokeWidth="2"
                      />
                    )}

                    {/* Outer Node circle */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 11 : 9}
                      fill={color.bg}
                      stroke={isSelected ? '#ffffff' : color.border}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                      className="transition-all hover:scale-125"
                    />

                    {/* Mini center dot */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 3.5 : 2.5}
                      fill="#ffffff"
                    />

                    {/* Value Pill on Map */}
                    <rect
                      x={pt.x - 18}
                      y={pt.y - (isSelected ? 26 : 22)}
                      width="36"
                      height="15"
                      rx="7.5"
                      fill={isSelected ? '#10b981' : 'rgba(15, 23, 42, 0.85)'}
                      stroke={isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.25)'}
                      strokeWidth="1"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - (isSelected ? 16 : 12)}
                      fill="#ffffff"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {metricValue}
                    </text>

                    {/* District Name Label */}
                    <text
                      x={pt.x}
                      y={pt.y + (isSelected ? 19 : 17)}
                      fill={isSelected ? '#34d399' : '#e2e8f0'}
                      fontSize={isSelected ? '11' : '9.5'}
                      fontWeight={isSelected ? '800' : '600'}
                      textAnchor="middle"
                      style={{
                        paintOrder: 'stroke',
                        stroke: '#0f172a',
                        strokeWidth: 3,
                        strokeLinejoin: 'round',
                      }}
                    >
                      {isTe ? pt.nameTe : pt.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Footer Tip */}
          <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {isTe
                  ? 'జిల్లాను మార్చడానికి పటంపై ఉన్న జిల్లాను తాకండి'
                  : 'Click on any district node to load hyper-local forecast'}
              </span>
            </span>
            <span className="font-bold text-emerald-400 hidden sm:inline">
              {selectedDistrict} Selected
            </span>
          </div>
        </div>

        {/* Hyper-Local Forecast & Agronomy Advisory (5 cols on lg) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-4">
          {/* Selected District Header */}
          <div className="border-b border-slate-100 pb-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 font-extrabold text-sm">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                    <span>{selectedDistrict}</span>
                    <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-slate-100 text-slate-600">
                      {MAP_DISTRICT_POINTS.find((p) => p.id === selectedDistrict)?.region || 'AP / Telangana'}
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {isTe
                      ? `హైపర్-లోకల్ వ్యవసాయ వాతావరణ సమాచారం`
                      : `Hyper-Local Farm Weather Station`}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xl font-black text-slate-900 block leading-none">
                  {currentWeather.temperature}°C
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                  {currentWeather.condition}
                </span>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-slate-100 text-center">
              <div className="p-1.5 rounded-lg bg-slate-50">
                <span className="text-[9px] uppercase font-bold text-slate-500 block">
                  {isTe ? 'వర్ష సూచన' : 'Rain Prob'}
                </span>
                <span className="text-xs font-black text-blue-700">
                  {currentWeather.rainfallChance}%
                </span>
              </div>
              <div className="p-1.5 rounded-lg bg-slate-50">
                <span className="text-[9px] uppercase font-bold text-slate-500 block">
                  {isTe ? 'తేమ' : 'Humidity'}
                </span>
                <span className="text-xs font-black text-teal-700">
                  {currentWeather.humidity}%
                </span>
              </div>
              <div className="p-1.5 rounded-lg bg-slate-50">
                <span className="text-[9px] uppercase font-bold text-slate-500 block">
                  {isTe ? 'గాలి వేగం' : 'Wind Speed'}
                </span>
                <span className="text-xs font-black text-slate-700">
                  {currentWeather.windSpeedKmH} km/h
                </span>
              </div>
            </div>
          </div>

          {/* Spray & Agronomy Safety Advisory */}
          <div className={`p-3 rounded-xl border flex items-start gap-2.5 ${sprayBadge.color}`}>
            {sprayBadge.icon}
            <div className="space-y-0.5 text-xs">
              <span className="font-extrabold block text-[11px]">
                {isTe ? sprayBadge.labelTe : sprayBadge.labelEn}
              </span>
              <p className="text-[11px] leading-tight font-medium opacity-90">
                {isTe ? sprayBadge.descTe : sprayBadge.descEn}
              </p>
            </div>
          </div>

          {/* Forecast Tabs: Hourly vs 5-Day */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isTe ? 'వాతావరణ అంచనా' : 'Forecast Timeline'}</span>
              </span>

              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-xs">
                <button
                  onClick={() => setForecastTab('hourly')}
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    forecastTab === 'hourly'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {isTe ? '24 గంటలు' : '24 Hours'}
                </button>
                <button
                  onClick={() => setForecastTab('5day')}
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    forecastTab === '5day'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {isTe ? '5 రోజులు' : '5 Days'}
                </button>
              </div>
            </div>

            {/* Hourly View */}
            {forecastTab === 'hourly' && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5">
                {hourlyForecast.map((hr, idx) => (
                  <div
                    key={idx}
                    className={`shrink-0 w-16 p-2 rounded-xl text-center space-y-1 border ${
                      idx === 0
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-slate-50 border-slate-150'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-slate-600 block">
                      {hr.time}
                    </span>
                    <span className="text-xs font-black text-slate-900 block">
                      {hr.temp}°C
                    </span>
                    <div className="flex items-center justify-center gap-0.5 text-[10px] font-bold text-blue-600">
                      <Droplets className="w-2.5 h-2.5 shrink-0" />
                      <span>{hr.rainChance}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 5-Day View */}
            {forecastTab === '5day' && (
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {fiveDayForecast.map((day, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-xl bg-slate-50 hover:bg-emerald-50/40 border border-slate-150 transition-colors text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-slate-900 text-xs">
                          {isTe ? day.dayNameTe : day.dayNameEn}
                        </span>
                        <span className="text-[10px] text-slate-600">({day.condition})</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-extrabold text-slate-900">
                          {day.tempMax}° / {day.tempMin}°
                        </span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.2 rounded-md ${
                            day.rainChance >= 50
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {day.rainChance}% Rain
                        </span>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-600 leading-tight">
                      🌱 {isTe ? day.farmingSuitabilityTe : day.farmingSuitabilityEn}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Set as Active District CTA */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-[11px] text-slate-600 font-medium">
              {isTe ? 'సాగు దశలు ఈ జిల్లాకు లింక్ అయ్యాయి' : 'Farming steps synced to this location'}
            </span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isTe ? 'యాక్టివ్' : 'Active'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

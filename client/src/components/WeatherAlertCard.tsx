import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ActiveFarmingCrop } from '../types';
import { getDistrictWeather, getFarmingAdvisory } from '../data/mockWeather';
import { WeatherMapVisualization } from './WeatherMapVisualization';
import {
  CloudRain,
  Sun,
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  MapPin,
  Sparkles,
  Info,
  Map,
  ArrowRight,
} from 'lucide-react';

interface WeatherAlertCardProps {
  district: string;
  activeCrops: ActiveFarmingCrop[];
  onDistrictChange?: (district: string) => void;
}

export const WeatherAlertCard: React.FC<WeatherAlertCardProps> = ({
  district,
  activeCrops,
  onDistrictChange,
}) => {
  const { language } = useLanguage();
  const isTe = language === 'te';
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [viewMode, setViewMode] = useState<'summary' | 'map'>('summary');

  const weather = getDistrictWeather(district);
  const advisory = getFarmingAdvisory(weather, activeCrops);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setRefreshKey((k) => k + 1);
    }, 450);
  };

  return (
    <div
      key={refreshKey}
      className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all space-y-4"
    >
      {/* Top Row: Title, View Switch, Location & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            {viewMode === 'map' ? <Map className="w-5 h-5" /> : <CloudSun className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                {viewMode === 'map'
                  ? isTe
                    ? 'ప్రాంతీయ వాతావరణ పటం & సూచనలు'
                    : 'Regional Weather Map & Forecast'
                  : isTe
                  ? 'వాతావరణ నివేదిక & సూచనలు'
                  : 'Real-Time Weather & Farming Alert'}
              </h3>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                {isTe ? 'లైవ్' : 'Live'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-emerald-600" />
              <span className="font-semibold text-slate-700">{district} District</span>
              <span>•</span>
              <span>{weather.condition}</span>
            </p>
          </div>
        </div>

        {/* View Switch Buttons & Refresh */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center bg-slate-100/80 p-0.5 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('summary')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'summary'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CloudSun className="w-3.5 h-3.5" />
              <span>{isTe ? 'సారాంశం' : 'Summary'}</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>{isTe ? 'వాతావరణ పటం' : 'Weather Map'}</span>
            </button>
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 rounded-xl text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
            title={isTe ? 'తాజాకరించండి' : 'Refresh weather data'}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-600' : ''}`} />
          </button>
        </div>
      </div>

      {/* VIEW 1: INTERACTIVE REGIONAL WEATHER MAP */}
      {viewMode === 'map' && (
        <WeatherMapVisualization
          selectedDistrict={district}
          onSelectDistrict={(newDistrict) => {
            if (onDistrictChange) {
              onDistrictChange(newDistrict);
            }
          }}
        />
      )}

      {/* VIEW 2: STANDARD CLEAN SUMMARY WITH QUICK LINK TO MAP */}
      {viewMode === 'summary' && (
        <div className="space-y-4">
          {/* Metrics Row: 4 Clean KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Temperature */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-150 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
                <Thermometer className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                  {isTe ? 'ఉష్ణోగ్రత' : 'Temp'}
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-extrabold text-slate-900">
                    {weather.temperature}°C
                  </span>
                  <span className="text-[10px] text-slate-600 font-medium">
                    ({weather.feelsLike}°)
                  </span>
                </div>
              </div>
            </div>

            {/* Rainfall / Rain Probability */}
            <div
              className={`p-3 rounded-xl border flex items-center gap-3 ${
                weather.rainfallChance >= 50
                  ? 'bg-blue-50/80 border-blue-200 text-blue-900'
                  : 'bg-slate-50 border-slate-150'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  weather.rainfallChance >= 50
                    ? 'bg-blue-200 text-blue-800'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                <CloudRain className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                  {isTe ? 'వర్ష సూచన' : 'Rain Chance'}
                </span>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-base font-extrabold ${
                      weather.rainfallChance >= 50 ? 'text-blue-800' : 'text-slate-900'
                    }`}
                  >
                    {weather.rainfallChance}%
                  </span>
                  {weather.rainfallExpectedMm > 0 && (
                    <span className="text-[10px] text-slate-600 font-medium">
                      (~{weather.rainfallExpectedMm}mm)
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Humidity */}
            <div
              className={`p-3 rounded-xl border flex items-center gap-3 ${
                weather.humidity >= 75
                  ? 'bg-teal-50/80 border-teal-200 text-teal-900'
                  : 'bg-slate-50 border-slate-150'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  weather.humidity >= 75
                    ? 'bg-teal-200 text-teal-800'
                    : 'bg-teal-100 text-teal-700'
                }`}
              >
                <Droplets className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                  {isTe ? 'తేమ' : 'Humidity'}
                </span>
                <span
                  className={`text-base font-extrabold ${
                    weather.humidity >= 75 ? 'text-teal-800' : 'text-slate-900'
                  }`}
                >
                  {weather.humidity}%
                </span>
              </div>
            </div>

            {/* Wind Speed */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-150 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <Wind className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                  {isTe ? 'గాలి వేగం' : 'Wind'}
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {weather.windSpeedKmH} <span className="text-[10px] font-medium text-slate-600">km/h</span>
                </span>
              </div>
            </div>
          </div>

          {/* Actionable Farming Advisory Banner */}
          <div
            className={`p-3.5 sm:p-4 rounded-xl border text-xs flex items-start gap-3 ${
              advisory.severity === 'warning'
                ? 'bg-amber-50/90 border-amber-300 text-amber-950'
                : advisory.severity === 'advisory'
                ? 'bg-blue-50/90 border-blue-200 text-blue-950'
                : 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {advisory.severity === 'warning' ? (
                <AlertTriangle className="w-4 h-4 text-amber-700" />
              ) : advisory.severity === 'advisory' ? (
                <Info className="w-4 h-4 text-blue-700" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              )}
            </div>

            <div className="space-y-1 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-xs">
                  {isTe ? advisory.titleTe : advisory.titleEn}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.2 rounded-full uppercase ${
                    advisory.severity === 'warning'
                      ? 'bg-amber-200 text-amber-900'
                      : advisory.severity === 'advisory'
                      ? 'bg-blue-200 text-blue-900'
                      : 'bg-emerald-200 text-emerald-900'
                  }`}
                >
                  {isTe ? 'వ్యవసాయ సూచన' : 'Farming Advisory'}
                </span>
              </div>

              <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
                {isTe ? advisory.messageTe : advisory.messageEn}
              </p>

              <p className="text-[11px] font-bold pt-0.5 text-slate-900">
                <span className="underline decoration-emerald-500/50">
                  {isTe ? 'సిఫార్సు చేసిన చర్య:' : 'Recommended Action:'}
                </span>{' '}
                {isTe ? advisory.recommendedActionTe : advisory.recommendedActionEn}
              </p>
            </div>
          </div>

          {/* Quick link button to open the weather map */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100 text-xs">
            <span className="text-[11px] text-slate-500">
              {isTe
                ? 'మ్యాప్‌పై క్లిక్ చేసి ఇతర ప్రాంతాల వర్షపాతం & ఉష్ణోగ్రతలను చూడండి'
                : 'Interactive rainfall radar & temperature heatmap available across all districts'}
            </span>
            <button
              onClick={() => setViewMode('map')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>{isTe ? 'వాతావరణ పటాన్ని తెరవండి' : 'View Weather Map & 5-Day Forecast'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

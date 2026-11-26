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
      className="bg-white rounded-2xl border border-[#e4dfd3] p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all space-y-4"
    >
      {/* Top Row: Title, View Switch, Location & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e4dfd3] pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#49a760]/15 text-[#255946] flex items-center justify-center shrink-0">
            {viewMode === 'map' ? <Map className="w-5 h-5" /> : <CloudSun className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#255946]">
                {viewMode === 'map'
                  ? isTe
                    ? 'ప్రాంతీయ వాతావరణ పటం & సూచనలు'
                    : 'Regional Weather Map & Forecast'
                  : isTe
                  ? 'వాతావరణ నివేదిక & సూచనలు'
                  : 'Real-Time Weather & Farming Alert'}
              </h3>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#49a760]/15 text-[#255946]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#49a760] animate-pulse" />
                {isTe ? 'లైవ్' : 'Live'}
              </span>
            </div>
            <p className="text-[11px] text-[#68746f] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-[#49a760]" />
              <span className="font-semibold text-[#1f2c27]">{district} District</span>
              <span>•</span>
              <span>{weather.condition}</span>
            </p>
          </div>
        </div>

        {/* View Switch Buttons & Refresh */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center bg-[#f6f5f2] p-0.5 rounded-xl border border-[#e4dfd3] text-xs">
            <button
              onClick={() => setViewMode('summary')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'summary'
                  ? 'bg-white text-[#255946] shadow-2xs'
                  : 'text-[#68746f] hover:text-[#255946]'
              }`}
            >
              <CloudSun className="w-3.5 h-3.5" />
              <span>{isTe ? 'సారాంశం' : 'Summary'}</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[#255946] text-white shadow-xs'
                  : 'text-[#68746f] hover:text-[#255946]'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>{isTe ? 'వాతావరణ పటం' : 'Weather Map'}</span>
            </button>
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 rounded-xl text-[#68746f] hover:text-[#255946] hover:bg-[#f6f5f2] transition-colors cursor-pointer"
            title={isTe ? 'తాజాకరించండి' : 'Refresh weather data'}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#49a760]' : ''}`} />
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
            <div className="p-3 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
                <Thermometer className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#68746f] block">
                  {isTe ? 'ఉష్ణోగ్రత' : 'Temp'}
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-extrabold text-[#1f2c27]">
                    {weather.temperature}°C
                  </span>
                  <span className="text-[10px] text-[#68746f] font-medium">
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
                  : 'bg-[#f6f5f2] border-[#e4dfd3]'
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
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#68746f] block">
                  {isTe ? 'వర్ష సూచన' : 'Rain Chance'}
                </span>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-base font-extrabold ${
                      weather.rainfallChance >= 50 ? 'text-blue-800' : 'text-[#1f2c27]'
                    }`}
                  >
                    {weather.rainfallChance}%
                  </span>
                  {weather.rainfallExpectedMm > 0 && (
                    <span className="text-[10px] text-[#68746f] font-medium">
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
                  : 'bg-[#f6f5f2] border-[#e4dfd3]'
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
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#68746f] block">
                  {isTe ? 'తేమ' : 'Humidity'}
                </span>
                <span
                  className={`text-base font-extrabold ${
                    weather.humidity >= 75 ? 'text-teal-800' : 'text-[#1f2c27]'
                  }`}
                >
                  {weather.humidity}%
                </span>
              </div>
            </div>

            {/* Wind Speed */}
            <div className="p-3 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#e3f1e7] text-[#255946] flex items-center justify-center shrink-0">
                <Wind className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#68746f] block">
                  {isTe ? 'గాలి వేగం' : 'Wind'}
                </span>
                <span className="text-base font-extrabold text-[#1f2c27]">
                  {weather.windSpeedKmH} <span className="text-[10px] font-medium text-[#68746f]">km/h</span>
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
                : 'bg-[#eef6f0] border-[#c8decb] text-[#173a2d]'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {advisory.severity === 'warning' ? (
                <AlertTriangle className="w-4 h-4 text-amber-700" />
              ) : advisory.severity === 'advisory' ? (
                <Info className="w-4 h-4 text-blue-700" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#255946]" />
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
                      : 'bg-[#d5ebd9] text-[#255946]'
                  }`}
                >
                  {isTe ? 'వ్యవసాయ సూచన' : 'Farming Advisory'}
                </span>
              </div>

              <p className="text-[11px] text-[#255946] leading-relaxed font-medium">
                {isTe ? advisory.messageTe : advisory.messageEn}
              </p>

              <p className="text-[11px] font-bold pt-0.5 text-[#1f2c27]">
                <span className="underline decoration-[#f7c35f]">
                  {isTe ? 'సిఫార్సు చేసిన చర్య:' : 'Recommended Action:'}
                </span>{' '}
                {isTe ? advisory.recommendedActionTe : advisory.recommendedActionEn}
              </p>
            </div>
          </div>

          {/* Quick link button to open the weather map */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-[#e4dfd3] text-xs">
            <span className="text-[11px] text-[#68746f]">
              {isTe
                ? 'మ్యాప్‌పై క్లిక్ చేసి ఇతర ప్రాంతాల వర్షపాతం & ఉష్ణోగ్రతలను చూడండి'
                : 'Interactive rainfall radar & temperature heatmap available across all districts'}
            </span>
            <button
              onClick={() => setViewMode('map')}
              className="text-xs font-bold text-[#255946] hover:text-[#255946] flex items-center gap-1 cursor-pointer transition-colors shrink-0 self-start sm:self-auto"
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

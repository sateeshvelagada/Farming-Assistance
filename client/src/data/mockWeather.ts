import { ActiveFarmingCrop } from '../types';

export interface WeatherData {
  district: string;
  temperature: number; // in Celsius
  feelsLike: number;
  humidity: number; // in percentage
  rainfallChance: number; // in percentage
  rainfallExpectedMm: number; // in mm
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Light Rain' | 'Thunderstorm';
  windSpeedKmH: number;
  uvIndex: number;
  airQuality: string;
  updatedAt: string;
}

export interface FarmingWeatherAdvisory {
  severity: 'normal' | 'advisory' | 'warning';
  titleEn: string;
  titleTe: string;
  messageEn: string;
  messageTe: string;
  recommendedActionEn: string;
  recommendedActionTe: string;
}

const DISTRICT_WEATHER_PRESETS: Record<string, Partial<WeatherData>> = {
  'Guntur': {
    temperature: 32,
    feelsLike: 35,
    humidity: 78,
    rainfallChance: 65,
    rainfallExpectedMm: 12,
    condition: 'Light Rain',
    windSpeedKmH: 14,
  },
  'Visakhapatnam': {
    temperature: 30,
    feelsLike: 34,
    humidity: 82,
    rainfallChance: 45,
    rainfallExpectedMm: 6,
    condition: 'Partly Cloudy',
    windSpeedKmH: 19,
  },
  'Krishna': {
    temperature: 33,
    feelsLike: 36,
    humidity: 75,
    rainfallChance: 55,
    rainfallExpectedMm: 9,
    condition: 'Cloudy',
    windSpeedKmH: 13,
  },
  'East Godavari': {
    temperature: 31,
    feelsLike: 35,
    humidity: 80,
    rainfallChance: 70,
    rainfallExpectedMm: 18,
    condition: 'Light Rain',
    windSpeedKmH: 16,
  },
  'West Godavari': {
    temperature: 31,
    feelsLike: 35,
    humidity: 79,
    rainfallChance: 60,
    rainfallExpectedMm: 14,
    condition: 'Cloudy',
    windSpeedKmH: 15,
  },
  'Kurnool': {
    temperature: 35,
    feelsLike: 37,
    humidity: 52,
    rainfallChance: 15,
    rainfallExpectedMm: 0,
    condition: 'Sunny',
    windSpeedKmH: 11,
  },
  'Anantapur': {
    temperature: 36,
    feelsLike: 38,
    humidity: 48,
    rainfallChance: 10,
    rainfallExpectedMm: 0,
    condition: 'Sunny',
    windSpeedKmH: 12,
  },
  'Warangal': {
    temperature: 32,
    feelsLike: 34,
    humidity: 68,
    rainfallChance: 35,
    rainfallExpectedMm: 3,
    condition: 'Partly Cloudy',
    windSpeedKmH: 10,
  },
  'Nizamabad': {
    temperature: 33,
    feelsLike: 35,
    humidity: 62,
    rainfallChance: 25,
    rainfallExpectedMm: 2,
    condition: 'Partly Cloudy',
    windSpeedKmH: 12,
  },
  'Prakasam': {
    temperature: 34,
    feelsLike: 37,
    humidity: 70,
    rainfallChance: 40,
    rainfallExpectedMm: 5,
    condition: 'Partly Cloudy',
    windSpeedKmH: 15,
  },
  'Chittoor': {
    temperature: 31,
    feelsLike: 33,
    humidity: 66,
    rainfallChance: 30,
    rainfallExpectedMm: 2,
    condition: 'Partly Cloudy',
    windSpeedKmH: 11,
  },
  'Kadapa': {
    temperature: 35,
    feelsLike: 38,
    humidity: 50,
    rainfallChance: 12,
    rainfallExpectedMm: 0,
    condition: 'Sunny',
    windSpeedKmH: 13,
  },
  'Karimnagar': {
    temperature: 33,
    feelsLike: 35,
    humidity: 64,
    rainfallChance: 20,
    rainfallExpectedMm: 1,
    condition: 'Sunny',
    windSpeedKmH: 10,
  },
  'Khammam': {
    temperature: 32,
    feelsLike: 35,
    humidity: 72,
    rainfallChance: 50,
    rainfallExpectedMm: 8,
    condition: 'Cloudy',
    windSpeedKmH: 14,
  },
  'Nalgonda': {
    temperature: 34,
    feelsLike: 36,
    humidity: 58,
    rainfallChance: 20,
    rainfallExpectedMm: 0,
    condition: 'Partly Cloudy',
    windSpeedKmH: 11,
  },
  'Adilabad': {
    temperature: 32,
    feelsLike: 34,
    humidity: 65,
    rainfallChance: 30,
    rainfallExpectedMm: 3,
    condition: 'Partly Cloudy',
    windSpeedKmH: 9,
  },
};

export function getDistrictWeather(districtName: string): WeatherData {
  const base = DISTRICT_WEATHER_PRESETS[districtName] || {
    temperature: 32,
    feelsLike: 35,
    humidity: 70,
    rainfallChance: 35,
    rainfallExpectedMm: 4,
    condition: 'Partly Cloudy',
    windSpeedKmH: 12,
  };

  return {
    district: districtName,
    temperature: base.temperature ?? 32,
    feelsLike: base.feelsLike ?? 35,
    humidity: base.humidity ?? 70,
    rainfallChance: base.rainfallChance ?? 35,
    rainfallExpectedMm: base.rainfallExpectedMm ?? 4,
    condition: (base.condition as WeatherData['condition']) ?? 'Partly Cloudy',
    windSpeedKmH: base.windSpeedKmH ?? 12,
    uvIndex: (base.temperature ?? 32) > 34 ? 8 : 6,
    airQuality: 'Good (AQI 42)',
    updatedAt: 'Live',
  };
}

export function getFarmingAdvisory(
  weather: WeatherData,
  activeCrops: ActiveFarmingCrop[]
): FarmingWeatherAdvisory {
  const hasRice = activeCrops.some((c) => c.cropId.toLowerCase().includes('rice'));
  const hasChilli = activeCrops.some((c) => c.cropId.toLowerCase().includes('chilli'));
  const hasCrops = activeCrops.length > 0;

  // High Rainfall Alert (> 50%)
  if (weather.rainfallChance >= 50) {
    return {
      severity: 'warning',
      titleEn: `Rain Alert: ${weather.rainfallChance}% Chance of Rainfall in ${weather.district}`,
      titleTe: `వర్షం హెచ్చరిక: ${weather.district}లో ${weather.rainfallChance}% వర్ష సూచన`,
      messageEn: `Expected rainfall (~${weather.rainfallExpectedMm} mm). Chemical sprays, urea broadcasting, and weedicide applications will be washed away.`,
      messageTe: `దాదాపు ${weather.rainfallExpectedMm} మి.మీ వర్షం కురిసే అవకాశం ఉంది. మందుల పిచికారీ మరియు యూరియా చల్లడం వాయిదా వేయండి.`,
      recommendedActionEn: hasRice
        ? 'Drain excess bund water to protect young seedlings. Postpone nitrogen top-dressing until showers pass.'
        : 'Avoid pesticide spray today. Check field drainage channels to prevent water stagnation.',
      recommendedActionTe: hasRice
        ? 'వరి పొలంలో మురుగు కాలువలు తెరవండి. వర్షం తగ్గే వరకు ఎరువులు చల్లరాదు.'
        : 'ఈరోజు మందుల పిచికారీ చేయవద్దు. నీరు నిలబడకుండా మురుగు కాలువలను సరిచేయండి.',
    };
  }

  // High Humidity Alert (> 75%)
  if (weather.humidity >= 75) {
    return {
      severity: 'advisory',
      titleEn: `High Humidity (${weather.humidity}%) - Fungal Infection Alert`,
      titleTe: `అధిక తేమ (${weather.humidity}%) - శిలీంద్ర తెగుళ్ల హెచ్చరిక`,
      messageEn: 'Warm and humid canopy conditions accelerate fungal blast, leaf spot, and sheath rot outbreaks.',
      messageTe: 'గాలిలో అధిక తేమ వలన ఆకుమచ్చ, అగ్గి తెగులు మరియు కాండం కుళ్ళు వంటి వ్యాధులు వేగంగా వ్యాపిస్తాయి.',
      recommendedActionEn: hasChilli
        ? 'Inspect lower leaves of chilli plants for powdery mildew. Keep furrows well aerated.'
        : 'Scout crops for spindle-shaped blast lesions on leaf margins. Keep recommended bio-fungicides ready.',
      recommendedActionTe: hasChilli
        ? 'మిర్చి మొక్కల కింది ఆకులను పరిశీలించండి. బోదెలలో గాలి ఆడేలా చూడండి.'
        : 'ఆకులపై అగ్గి తెగులు మచ్చలను గమనించండి. సిఫార్సు చేసిన మందులను సిద్ధంగా ఉంచుకోండి.',
    };
  }

  // High Temperature Alert (> 34°C)
  if (weather.temperature >= 35) {
    return {
      severity: 'advisory',
      titleEn: `High Heat Advisory (${weather.temperature}°C) in ${weather.district}`,
      titleTe: `తీవ్ర ఎండ తీవ్రత (${weather.temperature}°C) - ${weather.district}`,
      messageEn: 'Elevated daytime evaporation increases moisture stress on developing tillers and seedlings.',
      messageTe: 'తీవ్ర ఎండ వలన నేలలో తేమ త్వరగా ఆరిపోతుంది. మొక్కలు ఒత్తిడికి గురయ్యే అవకాశం ఉంది.',
      recommendedActionEn: 'Irrigate crops in early morning or evening hours. Maintain 3-4 cm standing water in paddy fields.',
      recommendedActionTe: 'ఉదయం లేదా సాయంత్రం వేళల్లో మాత్రమే నీరు పెట్టండి. వరి మడులలో 3-4 సెం.మీ నీరు ఉండేలా చూడండి.',
    };
  }

  // Favorable / Normal Weather
  return {
    severity: 'normal',
    titleEn: `Optimal Farming Weather in ${weather.district}`,
    titleTe: `${weather.district}లో అనుకూలమైన వ్యవసాయ వాతావరణం`,
    messageEn: `Temperature ${weather.temperature}°C, Humidity ${weather.humidity}%, Gentle wind ${weather.windSpeedKmH} km/h. Conditions are optimal for field operations.`,
    messageTe: `ఉష్ణోగ్రత ${weather.temperature}°C, తేమ ${weather.humidity}%, గాలి వేగం ${weather.windSpeedKmH} కి.మీ/గం. సాగు పనులకు చాలా అనుకూలం.`,
    recommendedActionEn: hasCrops
      ? 'Favorable window for fertilizer application, intercultural weeding, and scheduled drip irrigation.'
      : 'Good time for land preparation, seed procurement, and planned field work.',
    recommendedActionTe: hasCrops
      ? 'ఎరువుల యాజమాన్యం, కలుపు నివారణ మరియు నీటి పారుదలకు ఇది సరైన సమయం.'
      : 'దుక్కి దున్నడం, విత్తనాల ఎంపిక మరియు పొలం పనులకు అనువైన సమయం.',
  };
}

export interface HourlyForecast {
  time: string;
  temp: number;
  rainChance: number;
  condition: WeatherData['condition'];
}

export interface DayForecast {
  dayNameEn: string;
  dayNameTe: string;
  dateStr: string;
  tempMax: number;
  tempMin: number;
  rainChance: number;
  rainfallMm: number;
  condition: WeatherData['condition'];
  farmingSuitabilityEn: string;
  farmingSuitabilityTe: string;
  sprayCondition: 'Safe' | 'Moderate' | 'Avoid';
}

export interface DistrictMapPoint {
  id: string;
  name: string;
  nameTe: string;
  region: 'Coastal Andhra' | 'Rayalaseema' | 'Telangana';
  regionTe: string;
  x: number;
  y: number;
}

export const MAP_DISTRICT_POINTS: DistrictMapPoint[] = [
  // Telangana (North & Central)
  { id: 'Adilabad', name: 'Adilabad', nameTe: 'ఆదిలాబాద్', region: 'Telangana', regionTe: 'తెలంగాణ', x: 210, y: 55 },
  { id: 'Nizamabad', name: 'Nizamabad', nameTe: 'నిజామాబాద్', region: 'Telangana', regionTe: 'తెలంగాణ', x: 145, y: 110 },
  { id: 'Karimnagar', name: 'Karimnagar', nameTe: 'కరీంనగర్', region: 'Telangana', regionTe: 'తెలంగాణ', x: 245, y: 120 },
  { id: 'Warangal', name: 'Warangal', nameTe: 'వరంగల్', region: 'Telangana', regionTe: 'తెలంగాణ', x: 260, y: 185 },
  { id: 'Khammam', name: 'Khammam', nameTe: 'ఖమ్మం', region: 'Telangana', regionTe: 'తెలంగాణ', x: 330, y: 225 },
  { id: 'Nalgonda', name: 'Nalgonda', nameTe: 'నల్గొండ', region: 'Telangana', regionTe: 'తెలంగాణ', x: 215, y: 245 },

  // Coastal Andhra (North & Central Coast)
  { id: 'Visakhapatnam', name: 'Visakhapatnam', nameTe: 'విశాఖపట్నం', region: 'Coastal Andhra', regionTe: 'కోస్తా ఆంధ్ర', x: 535, y: 145 },
  { id: 'East Godavari', name: 'East Godavari', nameTe: 'తూర్పు గోదావరి', region: 'Coastal Andhra', regionTe: 'కోస్తా ఆంధ్ర', x: 460, y: 215 },
  { id: 'West Godavari', name: 'West Godavari', nameTe: 'పశ్చిమ గోదావరి', region: 'Coastal Andhra', regionTe: 'కోస్తా ఆంధ్ర', x: 410, y: 260 },
  { id: 'Krishna', name: 'Krishna', nameTe: 'కృష్ణా', region: 'Coastal Andhra', regionTe: 'కోస్తా ఆంధ్ర', x: 360, y: 295 },
  { id: 'Guntur', name: 'Guntur', nameTe: 'గుంటూరు', region: 'Coastal Andhra', regionTe: 'కోస్తా ఆంధ్ర', x: 300, y: 320 },
  { id: 'Prakasam', name: 'Prakasam', nameTe: 'ప్రకాశం', region: 'Coastal Andhra', regionTe: 'కోస్తా ఆంధ్ర', x: 275, y: 370 },

  // Rayalaseema (South & Southwest)
  { id: 'Kurnool', name: 'Kurnool', nameTe: 'కర్నూలు', region: 'Rayalaseema', regionTe: 'రాయలసీమ', x: 155, y: 315 },
  { id: 'Anantapur', name: 'Anantapur', nameTe: 'అనంతపురం', region: 'Rayalaseema', regionTe: 'రాయలసీమ', x: 110, y: 395 },
  { id: 'Kadapa', name: 'Kadapa', nameTe: 'కడప (వైఎస్ఆర్)', region: 'Rayalaseema', regionTe: 'రాయలసీమ', x: 210, y: 405 },
  { id: 'Chittoor', name: 'Chittoor', nameTe: 'చిత్తూరు', region: 'Rayalaseema', regionTe: 'రాయలసీమ', x: 235, y: 460 },
];

export function getDistrictHourlyForecast(districtName: string): HourlyForecast[] {
  const current = getDistrictWeather(districtName);
  const baseTemp = current.temperature;
  const baseRain = current.rainfallChance;

  return [
    { time: 'Now', temp: baseTemp, rainChance: baseRain, condition: current.condition },
    { time: '+3 hrs', temp: Math.min(38, baseTemp + 1), rainChance: Math.min(95, Math.max(5, baseRain + (baseRain > 40 ? 10 : -5))), condition: baseRain > 50 ? 'Light Rain' : 'Partly Cloudy' },
    { time: '+6 hrs', temp: Math.max(26, baseTemp - 2), rainChance: Math.min(95, Math.max(5, baseRain + (baseRain > 40 ? 5 : -10))), condition: baseRain > 60 ? 'Light Rain' : 'Cloudy' },
    { time: '+9 hrs', temp: Math.max(24, baseTemp - 4), rainChance: Math.max(5, baseRain - 15), condition: 'Partly Cloudy' },
    { time: '+12 hrs', temp: Math.max(23, baseTemp - 5), rainChance: Math.max(5, baseRain - 20), condition: 'Sunny' },
    { time: '+18 hrs', temp: Math.min(36, baseTemp + 2), rainChance: Math.min(95, Math.max(10, baseRain - 5)), condition: baseRain > 60 ? 'Partly Cloudy' : 'Sunny' },
    { time: '+24 hrs', temp: baseTemp, rainChance: Math.min(90, Math.max(10, baseRain + (Math.random() > 0.5 ? 5 : -5))), condition: current.condition },
  ];
}

export function getDistrict5DayForecast(districtName: string): DayForecast[] {
  const current = getDistrictWeather(districtName);
  const isHighRain = current.rainfallChance >= 50;

  return [
    {
      dayNameEn: 'Today',
      dayNameTe: 'ఈ రోజు',
      dateStr: 'Day 1',
      tempMax: current.temperature,
      tempMin: current.temperature - 6,
      rainChance: current.rainfallChance,
      rainfallMm: current.rainfallExpectedMm,
      condition: current.condition,
      farmingSuitabilityEn: isHighRain ? 'Hold pesticide spray. Ensure field drainage.' : 'Optimal for intercultural work and weeding.',
      farmingSuitabilityTe: isHighRain ? 'మందుల పిచికారీ ఆపండి. నీరు నిల్వ ఉండకుండా చూడండి.' : 'కలుపు నివారణ మరియు ఎరువుల నిర్వహణకు అనుకూలం.',
      sprayCondition: isHighRain ? 'Avoid' : 'Safe',
    },
    {
      dayNameEn: 'Tomorrow',
      dayNameTe: 'రేపు',
      dateStr: 'Day 2',
      tempMax: isHighRain ? current.temperature + 1 : current.temperature,
      tempMin: current.temperature - 5,
      rainChance: Math.max(10, current.rainfallChance - (isHighRain ? 15 : 0)),
      rainfallMm: isHighRain ? Math.max(2, Math.round(current.rainfallExpectedMm * 0.6)) : 0,
      condition: isHighRain ? 'Cloudy' : 'Sunny',
      farmingSuitabilityEn: isHighRain ? 'Moderate drizzle risk in afternoon. Spray in early morning only.' : 'Favorable day for foliar nutrition or drip irrigation.',
      farmingSuitabilityTe: isHighRain ? 'మధ్యాహ్నం జల్లులు పడే అవకాశం. ఉదయం వేళ మాత్రమే పనులు చేయండి.' : 'డ్రిప్ పారుదల మరియు పోషకాల విడుదలకు మంచి రోజు.',
      sprayCondition: isHighRain ? 'Moderate' : 'Safe',
    },
    {
      dayNameEn: 'Day 3',
      dayNameTe: '3వ రోజు',
      dateStr: 'Day 3',
      tempMax: current.temperature + 1,
      tempMin: current.temperature - 6,
      rainChance: Math.max(10, current.rainfallChance - (isHighRain ? 25 : -5)),
      rainfallMm: isHighRain ? 2 : 0,
      condition: 'Partly Cloudy',
      farmingSuitabilityEn: 'Safe spray window. Good sunlight for photosynthesis and crop growth.',
      farmingSuitabilityTe: 'మందులు పిచికారీ చేయడానికి సురక్షితమైన సమయం. మంచి ఎండ ఉంటుంది.',
      sprayCondition: 'Safe',
    },
    {
      dayNameEn: 'Day 4',
      dayNameTe: '4వ రోజు',
      dateStr: 'Day 4',
      tempMax: current.temperature + 2,
      tempMin: current.temperature - 5,
      rainChance: Math.max(5, Math.min(80, current.rainfallChance + (isHighRain ? -30 : 10))),
      rainfallMm: isHighRain ? 0 : 3,
      condition: 'Sunny',
      farmingSuitabilityEn: 'Dry canopy conditions. Great window for harvesting or threshing.',
      farmingSuitabilityTe: 'పొడి వాతావరణం. కోతలు మరియు ధాన్యం ఆరబెట్టుకోవడానికి అనుకూలం.',
      sprayCondition: 'Safe',
    },
    {
      dayNameEn: 'Day 5',
      dayNameTe: '5వ రోజు',
      dateStr: 'Day 5',
      tempMax: current.temperature + 1,
      tempMin: current.temperature - 6,
      rainChance: 25,
      rainfallMm: 1,
      condition: 'Partly Cloudy',
      farmingSuitabilityEn: 'Normal seasonal weather. Follow standard fertilizer schedules.',
      farmingSuitabilityTe: 'సాధారణ అనుకూల వాతావరణం. సాధారణ ఎరువుల మోతాదు పాటించవచ్చు.',
      sprayCondition: 'Safe',
    },
  ];
}

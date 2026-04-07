import { motion } from 'framer-motion';
import { Sun, Cloud, CloudRain, Wind, Loader2 } from 'lucide-react';
import { useWeather } from '../hooks/useWeather';

export const WeatherWidget = ({ location }) => {
  const { weather, loading } = useWeather(location);

  if (!location) return null;

  const getWeatherIcon = (code) => {
    // Basic mapping based on WMO Weather interpretation codes
    if (code === 0 || code === 1) return <Sun size={20} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" />;
    if (code >= 2 && code <= 48) return <Cloud size={20} className="text-gray-300 drop-shadow-[0_0_8px_rgba(156,163,175,0.6)]" />;
    return <CloudRain size={20} className="text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]" />;
  };

  const getWeatherDescription = (code) => {
    if (code === 0) return 'Clear Sky';
    if (code === 1 || code === 2 || code === 3) return 'Cloudy';
    if (code >= 45 && code <= 48) return 'Foggy';
    if (code >= 51 && code <= 67) return 'Rainy';
    if (code >= 71 && code <= 77) return 'Snow';
    if (code >= 80 && code <= 82) return 'Showers';
    if (code >= 95) return 'Thunderstorm';
    return 'Clear';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 200, delay: 0.2 }}
      className="z-20 flex flex-col shrink-0"
    >
      <div className={`backdrop-blur-md rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.4)] border py-1.5 px-3 flex items-center gap-2.5 transition-colors ${
          weather?.weathercode >= 51 ? 'bg-red-900/40 border-red-500/50' : 'bg-[#1E1E1E]/80 border-white/10'
      }`}>
        {loading ? (
          <div className="p-1">
            <Loader2 size={16} className="text-gray-400 animate-spin" />
          </div>
        ) : weather ? (
          <>
            <div className={`flex items-center justify-center rounded-full p-1.5 shadow-inner ${weather.weathercode >= 51 ? 'bg-red-500/20' : 'bg-black/30'}`}>
              {getWeatherIcon(weather.weathercode)}
            </div>
            <div className="flex items-center gap-3 pr-1">
              <div className="flex flex-col">
                <span className={`text-[11px] font-extrabold uppercase tracking-widest leading-none ${weather.weathercode >= 51 ? 'text-red-400 animate-pulse' : 'text-gray-400'}`}>
                  {weather.weathercode >= 51 ? 'WEATHER ALERT' : 'CURRENT'}
                </span>
                <span className="text-sm font-bold text-white tracking-tight flex items-baseline gap-1 mt-0.5">
                  {getWeatherDescription(weather.weathercode)} {Math.round(weather.temperature)}°
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="px-2 py-1 flex items-center gap-2">
            <Cloud size={16} className="text-gray-500" />
            <span className="text-xs text-gray-400">No Data</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

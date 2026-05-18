import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Sun, CloudRain, Wind, Thermometer, Droplets } from 'lucide-react';

const WeatherInsights = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await api.get('/weather/current?lat=40.7128&lon=-74.0060');
        setWeather(res.data);
      } catch (error) {
        console.error('Error fetching weather', error);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  if (loading) return <div className="text-center py-12">Loading weather insights...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Weather & Environment</h1>
        <p className="text-slate-500 mt-1">How today's environment affects your skin.</p>
      </div>

      {weather && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-8 bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-500/20 border-none">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-5xl font-bold mb-2">{weather.temp}°C</h2>
                <p className="text-blue-100 text-lg capitalize">{weather.description}</p>
              </div>
              <Sun className="w-16 h-16 text-yellow-300 drop-shadow-md" />
            </div>
            
            <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-200" />
                <div>
                  <p className="text-xs text-blue-200">Humidity</p>
                  <p className="font-semibold">{weather.humidity}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-yellow-200" />
                <div>
                  <p className="text-xs text-blue-200">UV Index</p>
                  <p className="font-semibold">{weather.uvIndex} (High)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 border-l-4 border-l-amber-500">
              <h3 className="font-bold text-lg text-slate-800 mb-2">Daily Skincare Advice</h3>
              <p className="text-slate-600">{weather.tip}</p>
            </div>
            
            <div className="glass-card p-6">
              <h3 className="font-bold text-sm text-slate-500 uppercase tracking-wider mb-4">Recommended Actions</h3>
              <ul className="space-y-3">
                {weather.uvIndex > 5 && (
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold">!</span>
                    <span className="text-sm text-slate-700">Apply SPF 50 sunscreen before going out. Reapply every 2 hours.</span>
                  </li>
                )}
                {weather.humidity < 40 && (
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">!</span>
                    <span className="text-sm text-slate-700">Low humidity detected. Consider using a heavier moisturizer or a hydrating mist.</span>
                  </li>
                )}
                {weather.temp > 25 && (
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">✓</span>
                    <span className="text-sm text-slate-700">Use lightweight, water-based products to prevent clogged pores.</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherInsights;

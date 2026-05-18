import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { Sparkles, Sun, Droplets, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [weather, setWeather] = useState(null);
  const [skinTestResult, setSkinTestResult] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [weatherRes, testRes] = await Promise.all([
          api.get('/weather/current?lat=40.7128&lon=-74.0060'), // Default coords (NYC)
          api.get('/skin-test/results').catch(() => ({ data: null }))
        ]);
        setWeather(weatherRes.data);
        if (testRes.data) {
          setSkinTestResult(testRes.data);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Hello, {user.name} 👋</h1>
          <p className="text-slate-500 mt-1">Here is your daily skincare overview.</p>
        </div>
        <Link to="/recommendations" className="btn-primary flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Get Recommendations
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Skin Status Card */}
        <div className="glass-card p-6 bg-gradient-to-br from-white to-primary-50 border-primary-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary-100 p-2 rounded-lg text-primary-600">
              <Droplets className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-800">Skin Profile</h2>
          </div>
          {skinTestResult ? (
            <div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold text-primary-600">{skinTestResult.healthScore}</span>
                <span className="text-sm text-slate-500 mb-1">/ 100 Health Score</span>
              </div>
              <p className="text-slate-600 capitalize">Type: <span className="font-medium text-slate-800">{user.skinType}</span></p>
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-sm text-slate-500 mb-3">You haven't taken the skin test yet.</p>
              <Link to="/skin-test" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center justify-center gap-1">
                Take Test <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        {/* Weather Insight Card */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
              <Sun className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-800">Weather Insights</h2>
          </div>
          {weather ? (
            <div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold text-slate-800">{weather.temp}°C</span>
                <span className="text-sm text-slate-500 mb-1 capitalize">{weather.description}</span>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 mt-4 border border-amber-100">
                <p className="text-sm text-amber-800 font-medium">💡 Tip of the day</p>
                <p className="text-xs text-amber-700 mt-1">{weather.tip}</p>
              </div>
            </div>
          ) : (
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-4 py-1">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Routine Summary Card */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-800">Quick Actions</h2>
          </div>
          <div className="space-y-3 mt-4">
            <Link to="/routine" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
              <span className="text-sm font-medium text-slate-700">View Routine</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link to="/progress" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
              <span className="text-sm font-medium text-slate-700">Log Daily Progress</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Calendar as CalendarIcon, CheckCircle } from 'lucide-react';

const Progress = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLogModal, setShowLogModal] = useState(false);
  const [condition, setCondition] = useState('normal');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await api.get('/progress/skin-log');
      setLogs(res.data);
    } catch (error) {
      console.error('Error fetching logs', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/progress/skin-log', {
        date: new Date(),
        skinCondition: condition
      });
      setShowLogModal(false);
      fetchLogs();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Skin Diary</h1>
          <p className="text-slate-500 mt-1">Track your skin's condition over time.</p>
        </div>
        <button onClick={() => setShowLogModal(true)} className="btn-primary flex items-center gap-2">
          <CheckCircle className="w-4 h-4" /> Log Today
        </button>
      </div>

      {showLogModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="glass-card p-8 w-full max-w-md animate-fade-in">
            <h2 className="text-xl font-bold mb-4 text-slate-800">How is your skin today?</h2>
            <form onSubmit={handleLogSubmit}>
              <select 
                className="input-field mb-6"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                <option value="normal">Normal</option>
                <option value="oily">Oily</option>
                <option value="dry">Dry</option>
                <option value="sensitive">Sensitive</option>
                <option value="irritated">Irritated</option>
              </select>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowLogModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Save Log</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-slate-500">Loading logs...</div>
      ) : (
        <div className="grid gap-4">
          {logs.map(log => (
            <div key={log._id} className="glass-card p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-primary-50 p-3 rounded-xl text-primary-500">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{new Date(log.date).toLocaleDateString()}</p>
                  <p className="text-sm text-slate-500 capitalize">Condition: <span className="font-medium text-slate-700">{log.skinCondition}</span></p>
                </div>
              </div>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200 border-dashed">
              No logs yet. Start tracking today!
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Progress;

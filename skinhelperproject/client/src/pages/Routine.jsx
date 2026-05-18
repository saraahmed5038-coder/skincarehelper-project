import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Sun, Moon } from 'lucide-react';

const Routine = () => {
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoutines = async () => {
      try {
        const res = await api.get('/routines');
        setRoutines(res.data);
      } catch (error) {
        console.error('Error fetching routines', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoutines();
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Routines</h1>
          <p className="text-slate-500 mt-1">Manage your daily skincare steps.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Routine
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">Loading routines...</div>
      ) : routines.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-500 mb-4">You haven't created any routines yet.</p>
          <button className="btn-secondary">Create Your First Routine</button>
        </div>
      ) : (
        <div className="space-y-6">
          {routines.map(routine => (
            <div key={routine._id} className="glass-card p-6 border-l-4 border-l-primary-500">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  {routine.type === 'morning' ? <Sun className="text-amber-500 w-5 h-5" /> : <Moon className="text-indigo-500 w-5 h-5" />}
                  <h3 className="text-xl font-bold text-slate-800">{routine.name}</h3>
                </div>
                <span className="text-sm px-3 py-1 bg-slate-100 rounded-full capitalize text-slate-600 font-medium">
                  {routine.type}
                </span>
              </div>
              
              <div className="space-y-3 pl-8 relative before:absolute before:inset-y-0 before:left-3 before:w-px before:bg-slate-200">
                {routine.steps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-6 top-1.5 w-3 h-3 bg-white border-2 border-primary-500 rounded-full"></div>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between items-center">
                      <span className="font-medium text-slate-700">Step {idx + 1}: {step.productId ? step.productId.name : 'Custom Step'}</span>
                      <span className="text-xs text-slate-500">{step.notes}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Routine;

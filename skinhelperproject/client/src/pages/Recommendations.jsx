import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Sparkles, ArrowRight } from 'lucide-react';

const Recommendations = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecs = async () => {
      try {
        const res = await api.get('/recommendations');
        setData(res.data);
      } catch (error) {
        console.error('Error fetching recs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecs();
  }, []);

  if (loading) return <div className="text-center py-20 text-slate-500 animate-pulse">Analyzing your skin profile...</div>;

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-purple-100 text-purple-600 rounded-2xl mb-4">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold text-slate-800 mb-3">AI Recommendations</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          {data?.explanation}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="glass-card p-6 sticky top-6">
            <h2 className="font-bold text-xl text-slate-800 mb-6">Suggested Routine</h2>
            <div className="space-y-4">
              {data?.routine.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm z-10">
                      {idx + 1}
                    </div>
                    {idx !== data.routine.length - 1 && <div className="w-px h-full bg-slate-200 my-1"></div>}
                  </div>
                  <div className="pb-6 pt-1">
                    <h3 className="font-semibold text-slate-800">{step.step}</h3>
                    <p className="text-sm text-slate-500 capitalize">{step.type}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full btn-primary mt-4">Save as Routine</button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-bold text-xl text-slate-800">Recommended Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data?.products.map((product) => (
              <div key={product._id} className="glass-card p-5 group hover:-translate-y-1 transition-all duration-300">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-md uppercase">
                    {product.category}
                  </span>
                  <span className="font-bold text-lg text-slate-800">${product.price}</span>
                </div>
                <h3 className="font-bold text-slate-800 mt-2">{product.name}</h3>
                <p className="text-sm text-slate-500 mb-4">{product.brand}</p>
                <button className="w-full btn-secondary text-sm flex items-center justify-center gap-2 group-hover:border-primary-500 group-hover:text-primary-600">
                  View <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;

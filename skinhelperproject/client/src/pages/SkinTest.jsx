import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';

const SkinTest = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { setUser, user } = useAuth();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await api.get('/skin-test/questions');
        setQuestions(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load questions', error);
      }
    };
    fetchQuestions();
  }, []);

  const handleOptionSelect = (option) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = {
      question: questions[currentStep].question,
      answer: option
    };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      submitTest(newAnswers);
    }
  };

  const submitTest = async (finalAnswers) => {
    try {
      setLoading(true);
      const res = await api.post('/skin-test/submit', {
        answers: finalAnswers,
        skinConcerns: ['General Health'] // Default for now
      });
      setUser({ ...user, skinType: res.data.skinType });
      navigate('/');
    } catch (error) {
      console.error('Failed to submit test', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-20">Loading questions...</div>;

  const progress = ((currentStep) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 text-center mb-2">Skin Analysis</h1>
        <p className="text-slate-500 text-center">Let's figure out your unique skin profile.</p>
      </div>

      <div className="mb-8 bg-slate-200 rounded-full h-2.5 overflow-hidden">
        <div className="bg-primary-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
      </div>

      {questions.length > 0 && currentStep < questions.length && (
        <div className="glass-card p-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-slate-800 mb-6 text-center">
            {questions[currentStep].question}
          </h2>
          
          <div className="space-y-3">
            {questions[currentStep].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-primary-500 hover:bg-primary-50 transition-all duration-200 text-slate-700 font-medium"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkinTest;

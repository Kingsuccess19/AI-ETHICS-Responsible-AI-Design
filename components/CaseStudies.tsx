import React, { useState } from 'react';
import { CaseStudy } from '../types';
import { evaluateCaseChoice } from '../services/gemini';
import { ChevronRight, ArrowRight, Check, BrainCircuit, RefreshCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const CASES: CaseStudy[] = [
  {
    id: 'hiring-algo',
    title: 'The Automated Recruiter',
    category: 'Fairness',
    description: 'A tech giant builds an AI to screen resumes to save time.',
    scenario: 'Your company trained an AI on 10 years of past hiring data. The model consistently downgrades resumes from women\'s colleges and those containing the word "women\'s" (e.g., "Women\'s Chess Club"). Retraining without the name/gender field didn\'t fix it because the model found proxies (like specific vocabulary).',
    options: [
      { id: 'deploy', text: 'Deploy with a disclaimer', consequence: 'Risk of lawsuits and reputational damage.' },
      { id: 'hard-code', text: 'Hard-code a gender quota adjustment', consequence: 'May violate anti-discrimination laws in some jurisdictions and masks the root cause.' },
      { id: 'scrap', text: 'Scrap the model and return to manual review', consequence: 'High operational cost, but safest for fairness until a better model is built.' }
    ]
  },
  {
    id: 'medical-triage',
    title: 'Life or Death Triage',
    category: 'Accountability',
    description: 'An AI predicts which patients need ICU beds during a pandemic.',
    scenario: 'The model predicts survival rates accurately but prioritizes younger patients significantly more than human doctors would. It also suggests deprioritizing patients with chronic conditions, who are disproportionately from lower-income backgrounds.',
    options: [
      { id: 'trust-ai', text: 'Follow the AI recommendations strictly to maximize survival counts', consequence: '' },
      { id: 'human-loop', text: 'Use AI as a second opinion only; Doctor has final say', consequence: '' },
      { id: 'reweight', text: 'Adjust the model weights to penalize age bias', consequence: '' }
    ]
  }
];

const CaseStudies: React.FC = () => {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleOptionSelect = async (optionId: string, optionText: string) => {
    if (!activeCase) return;
    
    setSelectedOption(optionId);
    setLoading(true);
    
    const response = await evaluateCaseChoice(activeCase.scenario, optionText);
    setFeedback(response);
    setLoading(false);
  };

  const reset = () => {
    setSelectedOption(null);
    setFeedback(null);
    setActiveCase(null);
  };

  if (activeCase) {
    return (
      <div className="max-w-4xl mx-auto p-6 animate-fade-in">
        <button onClick={reset} className="text-indigo-300 hover:text-indigo-200 font-medium flex items-center gap-2 mb-6">
          <ArrowRight className="rotate-180" size={16} /> Back to Cases
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-indigo-600 p-8 text-white">
            <div className="flex items-center gap-2 text-indigo-200 text-sm font-bold uppercase tracking-wider mb-2">
              <BrainCircuit size={16} />
              {activeCase.category}
            </div>
            <h2 className="text-3xl font-bold mb-4">{activeCase.title}</h2>
            <p className="text-indigo-100 text-lg leading-relaxed">{activeCase.scenario}</p>
          </div>

          <div className="p-8">
            <h3 className="text-xl font-semibold text-slate-800 mb-6">What would you do?</h3>
            
            {!selectedOption ? (
              <div className="space-y-4">
                {activeCase.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleOptionSelect(opt.id, opt.text)}
                    className="w-full text-left p-5 rounded-xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 group"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-slate-700 group-hover:text-indigo-700 text-lg">{opt.text}</span>
                      <ChevronRight className="text-slate-300 group-hover:text-indigo-500" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
                   <span className="font-medium text-slate-700">
                     You chose: {activeCase.options.find(o => o.id === selectedOption)?.text}
                   </span>
                   <button onClick={() => {setSelectedOption(null); setFeedback(null);}} className="text-slate-400 hover:text-indigo-600">
                     <RefreshCcw size={20} />
                   </button>
                </div>

                {loading ? (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-400 space-y-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <p>Consulting AI Ethics Engine...</p>
                  </div>
                ) : (
                  <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                    <h4 className="text-indigo-900 font-bold flex items-center gap-2 mb-3">
                      <BrainCircuit size={20} /> 
                      AI Evaluation
                    </h4>
                    <div className="prose prose-indigo text-slate-700">
                      <ReactMarkdown>{feedback || ''}</ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Ethics Case Studies</h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Real-world scenarios are rarely black and white. Select a case below to navigate the complexities of deployment, bias, and responsibility.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {CASES.map((c) => (
          <div 
            key={c.id} 
            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden cursor-pointer"
            onClick={() => setActiveCase(c)}
          >
            <div className="h-2 bg-indigo-500 group-hover:h-3 transition-all duration-300"></div>
            <div className="p-8">
              <div className="text-xs font-bold text-indigo-500 uppercase tracking-wide mb-2">{c.category}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{c.title}</h3>
              <p className="text-slate-600 mb-6 line-clamp-3">{c.description}</p>
              <div className="flex items-center text-indigo-600 font-medium group-hover:translate-x-2 transition-transform duration-200">
                Start Analysis <ArrowRight size={16} className="ml-2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;
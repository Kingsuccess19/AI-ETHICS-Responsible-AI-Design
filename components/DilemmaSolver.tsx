import React, { useState } from 'react';
import { analyzeEthicalDilemma } from '../services/gemini';
import { Send, Shield, AlertTriangle, Lock, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const DilemmaSolver: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);
    const result = await analyzeEthicalDilemma(input);
    setResponse(result);
    setLoading(false);
  };

  const examples = [
    "My facial recognition app works better on light skin than dark skin.",
    "I want to scrape public user data to train a chatbot without asking consent.",
    "Should an autonomous vehicle swerve to hit a wall (killing passenger) to save 5 pedestrians?"
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-900/30 rounded-full mb-4 border border-indigo-500/30">
          <Shield className="text-indigo-400" size={32} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">AI Ethicist Consultant</h2>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Submit a technical or moral dilemma related to AI development. 
          Our system uses the Gemini API to audit the scenario against frameworks like Utilitarianism, Deontology, and Rawlsian Fairness.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-amber-500" />
              Try an Example
            </h3>
            <div className="space-y-3">
              {examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setInput(ex)}
                  className="w-full text-left text-sm p-3 bg-slate-50 rounded-lg border border-slate-200 hover:border-indigo-400 hover:shadow-sm transition-all text-slate-600 hover:bg-indigo-50"
                >
                  "{ex}"
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/30 text-sm text-blue-200">
            <div className="flex items-center gap-2 font-bold mb-2 text-blue-300">
              <Lock size={16} />
              Privacy Note
            </div>
            Do not share PII (Personally Identifiable Information) or sensitive proprietary code. This tool is for educational simulation purposes.
          </div>
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="relative mb-6">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your ethical dilemma here..."
              className="w-full min-h-[150px] p-4 rounded-xl border-2 border-slate-700 bg-slate-900/50 text-slate-100 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 outline-none resize-y shadow-sm text-lg placeholder:text-slate-500"
            />
            <div className="absolute bottom-4 right-4">
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-white transition-all
                  ${loading || !input.trim() ? 'bg-slate-700 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'}`}
              >
                {loading ? 'Analyzing...' : 'Analyze Dilemma'} <Send size={18} />
              </button>
            </div>
          </form>

          {loading && (
             <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-md animate-pulse space-y-4">
               <div className="h-4 bg-slate-200 rounded w-3/4"></div>
               <div className="h-4 bg-slate-200 rounded w-1/2"></div>
               <div className="h-4 bg-slate-200 rounded w-5/6"></div>
             </div>
          )}

          {response && !loading && (
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-lg animate-fade-in text-slate-800">
              <h3 className="text-xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
                <AlertTriangle className="text-indigo-600" />
                Ethical Analysis Report
              </h3>
              <div className="prose prose-slate prose-headings:text-indigo-900 prose-strong:text-indigo-700 max-w-none">
                <ReactMarkdown>{response}</ReactMarkdown>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DilemmaSolver;
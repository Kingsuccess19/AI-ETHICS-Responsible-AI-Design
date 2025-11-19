import React, { useState } from 'react';
import { getFastResponse } from '../services/gemini';
import { Zap, Check } from 'lucide-react';

const QuickAssist: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleQuickAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await getFastResponse(input);
      setOutput(res);
    } catch (e) {
      setOutput("Error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-1 shadow-xl">
        <div className="bg-white rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4 text-orange-600 font-bold uppercase text-xs tracking-widest">
            <Zap size={16} fill="currentColor" />
            Flash Lite Engine
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Quick Assist</h2>
          
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Need a quick summary, translation, or edit? Ask here..."
            className="w-full p-4 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-orange-200 text-lg mb-4 resize-none h-32"
          />
          
          <button
            onClick={handleQuickAsk}
            disabled={loading || !input.trim()}
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold transition-all shadow-md active:scale-95 flex justify-center"
          >
            {loading ? "Processing..." : "Go Fast"}
          </button>
        </div>
      </div>

      {output && (
        <div className="mt-6 p-6 bg-white rounded-2xl shadow-md border border-slate-100 animate-fade-in">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-slate-400">RESPONSE</span>
            <button onClick={() => {setInput(''); setOutput('');}} className="text-slate-400 hover:text-slate-600">Clear</button>
          </div>
          <p className="text-slate-800 whitespace-pre-wrap">{output}</p>
        </div>
      )}
    </div>
  );
};

export default QuickAssist;
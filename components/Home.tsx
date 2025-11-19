import React from 'react';
import { AppView } from '../types';
import { Scale, Users, BrainCircuit, ArrowRight, MessageSquare, Mic, Video, Search, Zap, ScanEye } from 'lucide-react';

interface HomeProps {
  onStart: (view: AppView) => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  const tools = [
    { id: AppView.CHATBOT, label: "AI Chat (Pro)", icon: MessageSquare, color: "bg-indigo-500" },
    { id: AppView.LIVE, label: "Live Audio", icon: Mic, color: "bg-red-500" },
    { id: AppView.VISION, label: "Vision Lab", icon: ScanEye, color: "bg-purple-500" },
    { id: AppView.VEO, label: "Veo Studio", icon: Video, color: "bg-pink-500" },
    { id: AppView.SEARCH, label: "Search", icon: Search, color: "bg-blue-500" },
    { id: AppView.FAST, label: "Quick Assist", icon: Zap, color: "bg-amber-500" },
  ];

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      <div className="flex-grow flex items-center justify-center py-16 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-block p-2 px-4 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 font-medium text-sm tracking-wide animate-fade-in">
            RESPONSIBLE AI INITIATIVE
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-white">
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Fair</span> & 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400"> Trusted</span> AI Systems
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Explore advanced Gemini capabilities including Live Audio, Veo Video Generation, and Grounded Search within an ethical framework.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto pt-8">
             {tools.map(tool => (
               <button 
                 key={tool.id}
                 onClick={() => onStart(tool.id)}
                 className="p-4 bg-slate-800/40 hover:bg-slate-700/60 border border-slate-700/50 rounded-xl flex flex-col items-center gap-3 transition-all hover:-translate-y-1 hover:shadow-lg group backdrop-blur-sm"
               >
                 <div className={`p-3 rounded-full ${tool.color} bg-opacity-20 text-white group-hover:scale-110 transition-transform`}>
                   <tool.icon size={24} />
                 </div>
                 <span className="font-semibold text-slate-200">{tool.label}</span>
               </button>
             ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => onStart(AppView.CASES)}
              className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold text-lg transition-all hover:bg-indigo-50 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
            >
              Start Case Studies <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="py-16 px-6 border-t border-white/5 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Core Modules</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div onClick={() => onStart(AppView.AUDIT)} className="cursor-pointer group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 transition-all hover:bg-slate-800/50">
                <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <Scale size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-100">Algorithmic Fairness</h3>
                <p className="text-slate-400 mt-2">
                  Simulate bias audits and understand disparate impact metrics.
                </p>
              </div>
              
              <div onClick={() => onStart(AppView.CASES)} className="cursor-pointer group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-pink-500/50 transition-all hover:bg-slate-800/50">
                <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-400 mb-4 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-100">Case Studies</h3>
                <p className="text-slate-400 mt-2">
                  Navigate real-world ethical dilemmas in hiring and healthcare.
                </p>
              </div>

              <div onClick={() => onStart(AppView.DILEMMA)} className="cursor-pointer group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all hover:bg-slate-800/50">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-400 mb-4 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                  <BrainCircuit size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-100">Ethical Reasoning</h3>
                <p className="text-slate-400 mt-2">
                  AI-powered analysis of complex moral scenarios.
                </p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
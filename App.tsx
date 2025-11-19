import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import BiasAudit from './components/BiasAudit';
import CaseStudies from './components/CaseStudies';
import DilemmaSolver from './components/DilemmaSolver';
import ChatBot from './components/ChatBot';
import LiveAudio from './components/LiveAudio';
import VeoStudio from './components/VeoStudio';
import VisionLab from './components/VisionLab';
import SearchGrounding from './components/SearchGrounding';
import QuickAssist from './components/QuickAssist';
import { AppView } from './types';
import { Scale, Users, Code, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Home onStart={setCurrentView} />;
      case AppView.AUDIT:
        return <BiasAudit />;
      case AppView.CASES:
        return <CaseStudies />;
      case AppView.DILEMMA:
        return <DilemmaSolver />;
      case AppView.CHATBOT:
        return <ChatBot />;
      case AppView.LIVE:
        return <LiveAudio />;
      case AppView.VEO:
        return <VeoStudio />;
      case AppView.VISION:
        return <VisionLab />;
      case AppView.SEARCH:
        return <SearchGrounding />;
      case AppView.FAST:
        return <QuickAssist />;
      default:
        return <Home onStart={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050208] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-950/40 via-[#050208] to-[#050208] text-slate-100 font-sans flex flex-col">
      <Navigation currentView={currentView} onChangeView={setCurrentView} />
      <main className="flex-grow fade-in-enter-active relative z-10">
        {renderView()}
      </main>
      
      <footer className="bg-black/40 text-slate-400 py-12 border-t border-purple-900/30 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand & Desc */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-900/50">
                  <Scale size={20} className="text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight">EthosAI</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                An interactive educational platform dedicated to the principles of responsible AI design, fairness, and algorithmic accountability.
              </p>
            </div>

            {/* Developers */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Users size={18} className="text-indigo-400" />
                Development Team
              </h3>
              <div className="text-sm text-slate-400 space-y-3">
                <p className="font-medium text-slate-200 leading-relaxed">
                  Developed by Success Edoh, Josephine Duba
                </p>
                <div className="space-y-2">
                  <p>and other PLP Students from:</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-slate-800/80 rounded-full text-xs border border-slate-700 flex items-center gap-1 hover:bg-slate-700 transition-colors cursor-default" title="Nigeria">
                      🇳🇬 Nigeria
                    </span>
                    <span className="px-3 py-1 bg-slate-800/80 rounded-full text-xs border border-slate-700 flex items-center gap-1 hover:bg-slate-700 transition-colors cursor-default" title="Sierra Leone">
                      🇸🇱 Sierra Leone
                    </span>
                    <span className="px-3 py-1 bg-slate-800/80 rounded-full text-xs border border-slate-700 flex items-center gap-1 hover:bg-slate-700 transition-colors cursor-default" title="Kenya">
                      🇰🇪 Kenya
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Code size={18} className="text-emerald-400" />
                Technology
              </h3>
              <ul className="text-sm text-slate-400 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  Powered by Google Gemini API
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  React & Tailwind CSS
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                  Recharts Visualization
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800/50 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} EthosAI. Educational Use Only.</p>
            <p className="flex items-center gap-2">
              <ShieldCheck size={14} />
              Designing Responsible and Fair AI Systems
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
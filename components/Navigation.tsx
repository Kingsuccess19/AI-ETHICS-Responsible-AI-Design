import React from 'react';
import { AppView } from '../types';
import { Scale, FileText, ShieldAlert, Home, Menu, X, MessageSquare, Video, Mic, Search, Zap, ScanEye } from 'lucide-react';

interface NavigationProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: AppView.HOME, label: 'Home', icon: Home },
    { id: AppView.CASES, label: 'Case Studies', icon: FileText },
    { id: AppView.AUDIT, label: 'Bias Audit', icon: Scale },
    { id: AppView.DILEMMA, label: 'Ethicist', icon: ShieldAlert },
    { id: AppView.CHATBOT, label: 'Chat', icon: MessageSquare },
    { id: AppView.LIVE, label: 'Live', icon: Mic },
    { id: AppView.VISION, label: 'Vision', icon: ScanEye },
    { id: AppView.VEO, label: 'Veo', icon: Video },
    { id: AppView.SEARCH, label: 'Search', icon: Search },
    { id: AppView.FAST, label: 'Quick', icon: Zap },
  ];

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => onChangeView(AppView.HOME)}>
              <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                <Scale size={20} className="text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight hidden md:block">EthosAI</span>
            </div>
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onChangeView(item.id)}
                    className={`px-3 py-2 rounded-md text-xs font-medium transition-colors duration-200 flex items-center gap-1.5
                      ${currentView === item.id 
                        ? 'bg-slate-800 text-indigo-400' 
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
                  >
                    <item.icon size={14} />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="-mr-2 flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 h-screen overflow-y-auto pb-20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onChangeView(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium flex items-center gap-3
                  ${currentView === item.id 
                    ? 'bg-slate-800 text-indigo-400' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
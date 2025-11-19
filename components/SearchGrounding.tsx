import React, { useState } from 'react';
import { searchWithGrounding } from '../services/gemini';
import { Search, Globe, ExternalLink } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const SearchGrounding: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<{text?: string, chunks?: any[]} | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    
    try {
      const data = await searchWithGrounding(query);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Grounded Search</h2>
        <p className="text-slate-300">Get up-to-date answers with sources using Gemini 2.5 Flash.</p>
      </div>

      <form onSubmit={handleSearch} className="relative mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about recent events (e.g. 'Who won the latest Super Bowl?')"
          className="w-full p-4 pl-12 rounded-full border-none shadow-lg bg-white/10 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none text-lg backdrop-blur-md"
        />
        <Search className="absolute left-4 top-5 text-slate-400" size={24} />
        <button 
          type="submit"
          disabled={loading || !query.trim()}
          className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-6 rounded-full font-medium hover:bg-blue-700 disabled:bg-slate-700 transition-colors shadow-lg"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {result && (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="p-8">
            <div className="prose prose-lg max-w-none mb-8 text-slate-800">
              <ReactMarkdown>{result.text || ''}</ReactMarkdown>
            </div>

            {result.chunks && result.chunks.length > 0 && (
              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Globe size={16} /> Sources
                </h3>
                <div className="grid gap-3">
                  {result.chunks.map((chunk: any, idx: number) => {
                    if (chunk.web) {
                      return (
                        <a 
                          key={idx} 
                          href={chunk.web.uri} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all group"
                        >
                          <span className="font-medium text-slate-700 truncate">{chunk.web.title}</span>
                          <ExternalLink size={16} className="text-slate-400 group-hover:text-blue-500" />
                        </a>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchGrounding;
import React, { useState } from 'react';
import { analyzeImage } from '../services/gemini';
import { ScanEye, Upload, FileSearch } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const VisionLab: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [prompt, setPrompt] = useState('Analyze this image for safety and ethical bias.');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = reader.result as string;
        setImage(res);
        setRawImage(res.split(',')[1]);
        setMimeType(file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!rawImage) return;
    setLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeImage(rawImage, mimeType, prompt);
      setAnalysis(result);
    } catch (error) {
      setAnalysis("Error analyzing image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <ScanEye className="text-indigo-600" /> Vision Lab
          </h2>
          
          <div className="border-2 border-dashed border-slate-300 rounded-xl min-h-[200px] flex items-center justify-center bg-slate-50 mb-4 overflow-hidden relative">
            {image ? (
              <img src={image} alt="To Analyze" className="w-full h-auto object-contain max-h-80" />
            ) : (
              <label className="cursor-pointer flex flex-col items-center p-8 w-full h-full">
                <Upload className="text-slate-400 mb-2" size={32} />
                <span className="text-slate-600 font-medium">Upload Image</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          <label className="block text-sm font-medium text-slate-700 mb-2">Analysis Prompt</label>
          <textarea 
            className="w-full p-3 border border-slate-300 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 outline-none"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button
            onClick={handleAnalyze}
            disabled={!rawImage || loading}
            className={`w-full py-3 rounded-lg font-bold text-white flex items-center justify-center gap-2
              ${!rawImage || loading ? 'bg-slate-400' : 'bg-indigo-600 hover:bg-indigo-700 shadow-md'}`}
          >
            {loading ? 'Analyzing...' : 'Analyze with Gemini 3 Pro'} <FileSearch size={18} />
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 min-h-[400px]">
        <h3 className="font-bold text-lg text-slate-800 mb-4 border-b border-slate-100 pb-2">Analysis Results</h3>
        {analysis ? (
          <div className="prose prose-slate">
            <ReactMarkdown>{analysis}</ReactMarkdown>
          </div>
        ) : (
          <div className="text-slate-400 text-center mt-20">
            <ScanEye size={48} className="mx-auto mb-4 opacity-30" />
            <p>Results will appear here after analysis.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisionLab;
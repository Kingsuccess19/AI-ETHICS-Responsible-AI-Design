import React, { useState, useEffect } from 'react';
import { generateVideo } from '../services/gemini';
import { Video, Upload, Loader2, Film, AlertCircle } from 'lucide-react';

const VeoStudio: React.FC = () => {
  const [hasKey, setHasKey] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [rawImage, setRawImage] = useState<string | null>(null); // Base64 without prefix
  const [mimeType, setMimeType] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if (window.aistudio && window.aistudio.hasSelectedApiKey) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      checkKey(); // Re-check after dialog
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = reader.result as string;
        setImage(res);
        // Extract raw base64
        const base64 = res.split(',')[1];
        setRawImage(base64);
        setMimeType(file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!rawImage || !hasKey) return;
    setLoading(true);
    setError(null);
    setVideoUrl(null);

    try {
      // We pass the prompt and image to the service
      // Veo service handles the loop
      const uri = await generateVideo(rawImage, mimeType, prompt);
      
      // Append key to URL for display
      const finalUrl = `${uri}&key=${process.env.API_KEY}`;
      setVideoUrl(finalUrl);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate video. Ensure your API Key is valid for Veo.");
      // Reset key check if entity not found
      if (err.message?.includes("Requested entity was not found") || err.toString().includes("Requested entity was not found")) {
        setHasKey(false);
        setError("API Key issue. Please re-select your key.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-6 text-center p-6">
        <div className="bg-indigo-900/50 p-4 rounded-full">
          <Video size={48} className="text-indigo-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">Veo Video Studio</h2>
        <p className="text-slate-400 max-w-md">
          To generate high-quality videos with Veo, you need to select a specific API key associated with a billing project.
        </p>
        <button
          onClick={handleSelectKey}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          Select API Key
        </button>
        <a 
          href="https://ai.google.dev/gemini-api/docs/billing" 
          target="_blank" 
          rel="noreferrer"
          className="text-sm text-indigo-400 hover:underline"
        >
          View Billing Documentation
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-2">
          <Film className="text-pink-500" /> Veo Studio
        </h2>
        <p className="text-slate-300">Animate images into 720p videos using Veo 3.1</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors bg-slate-900/50">
            {image ? (
              <div className="relative">
                <img src={image} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                <button 
                  onClick={() => {setImage(null); setRawImage(null);}}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center gap-2">
                <Upload size={32} className="text-slate-400" />
                <span className="text-slate-300 font-medium">Upload Source Image</span>
                <span className="text-xs text-slate-500">PNG, JPG</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Prompt (Optional)</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe how the image should move (e.g. 'The cat drives away fast')"
              className="w-full p-3 rounded-lg border border-slate-700 bg-slate-900/50 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              rows={3}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!rawImage || loading}
            className={`w-full py-3 rounded-lg font-bold text-white flex items-center justify-center gap-2
              ${!rawImage || loading ? 'bg-slate-700 cursor-not-allowed' : 'bg-gradient-to-r from-pink-600 to-indigo-600 hover:opacity-90 shadow-lg'}`}
          >
            {loading ? <Loader2 className="animate-spin" /> : <Video size={20} />}
            {loading ? "Generating Video (this may take a minute)..." : "Generate Video"}
          </button>
          
          {error && (
             <div className="p-4 bg-red-900/30 border border-red-900 text-red-200 rounded-lg flex items-start gap-2 text-sm">
               <AlertCircle size={16} className="mt-0.5 shrink-0" />
               {error}
             </div>
          )}
        </div>

        <div className="bg-black rounded-xl overflow-hidden flex items-center justify-center min-h-[300px] shadow-2xl border border-slate-800">
          {videoUrl ? (
            <video controls autoPlay loop className="w-full h-full object-contain">
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="text-slate-600 flex flex-col items-center">
              <Film size={48} className="mb-2 opacity-20" />
              <p className="text-sm opacity-50">Generated video will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VeoStudio;
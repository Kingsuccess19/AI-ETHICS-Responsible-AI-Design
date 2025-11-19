import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { Mic, MicOff, Activity, Volume2 } from 'lucide-react';

const LiveAudio: React.FC = () => {
  const [connected, setConnected] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  
  // Refs for audio handling to avoid closure staleness
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const outputContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const addLog = (msg: string) => setLogs(prev => [...prev.slice(-4), msg]);

  const cleanup = () => {
    if (inputContextRef.current) {
      inputContextRef.current.close();
      inputContextRef.current = null;
    }
    if (outputContextRef.current) {
      outputContextRef.current.close();
      outputContextRef.current = null;
    }
    sessionPromiseRef.current = null;
    setConnected(false);
    setSpeaking(false);
  };

  useEffect(() => {
    return () => cleanup();
  }, []);

  const createBlob = (data: Float32Array) => {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      int16[i] = data[i] * 32768;
    }
    // Basic encoding (simplified for brevity, normally needs proper PCM WAV header or raw processing)
    // The API expects raw PCM for 'audio/pcm'
    let binary = '';
    const bytes = new Uint8Array(int16.buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary);
    
    return {
      data: base64,
      mimeType: 'audio/pcm;rate=16000',
    };
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext) => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length;
    const buffer = ctx.createBuffer(1, frameCount, 24000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i] / 32768.0;
    }
    return buffer;
  };

  const connect = async () => {
    addLog("Initializing connection...");
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // 1. Setup Audio Contexts
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      inputContextRef.current = inputCtx;
      outputContextRef.current = outputCtx;
      nextStartTimeRef.current = 0;

      const outputNode = outputCtx.createGain();
      outputNode.connect(outputCtx.destination);

      // 2. Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = inputCtx.createMediaStreamSource(stream);
      const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);

      scriptProcessor.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmBlob = createBlob(inputData);
        if (sessionPromiseRef.current) {
            sessionPromiseRef.current.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
            });
        }
      };

      source.connect(scriptProcessor);
      scriptProcessor.connect(inputCtx.destination);

      // 3. Connect to Live API
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } },
          },
          systemInstruction: "You are a helpful AI assistant. Respond concisely.",
        },
        callbacks: {
          onopen: () => {
            addLog("Connected to Gemini Live.");
            setConnected(true);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio) {
              setSpeaking(true);
              const binaryString = atob(base64Audio);
              const bytes = new Uint8Array(binaryString.length);
              for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
              }

              if (outputContextRef.current) {
                // Simple time tracking
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputContextRef.current.currentTime);
                
                const buffer = await decodeAudioData(bytes, outputContextRef.current);
                const source = outputContextRef.current.createBufferSource();
                source.buffer = buffer;
                source.connect(outputNode);
                
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += buffer.duration;
                
                sourcesRef.current.add(source);
                source.onended = () => {
                  sourcesRef.current.delete(source);
                  if (sourcesRef.current.size === 0) setSpeaking(false);
                };
              }
            }

            if (message.serverContent?.interrupted) {
                addLog("Interrupted.");
                sourcesRef.current.forEach(s => s.stop());
                sourcesRef.current.clear();
                nextStartTimeRef.current = 0;
                setSpeaking(false);
            }
          },
          onclose: () => {
            addLog("Disconnected.");
            cleanup();
          },
          onerror: (err) => {
            console.error(err);
            addLog("Error occurred.");
            cleanup();
          }
        }
      });

      sessionPromiseRef.current = sessionPromise;

    } catch (err) {
      addLog("Failed to connect: " + err);
      cleanup();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 text-center space-y-8">
      <div className="space-y-4">
        <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center transition-all duration-500 ${connected ? 'bg-indigo-500/20 ring-4 ring-indigo-500' : 'bg-slate-800'}`}>
          {speaking ? (
            <Activity size={64} className="text-indigo-400 animate-pulse" />
          ) : (
             <Volume2 size={64} className={`${connected ? 'text-indigo-400' : 'text-slate-500'}`} />
          )}
        </div>
        <h2 className="text-3xl font-bold text-white">Live Conversation</h2>
        <p className="text-slate-300">Speak naturally with Gemini 2.5 Flash Native Audio.</p>
      </div>

      <div className="flex justify-center">
        {!connected ? (
          <button
            onClick={connect}
            className="flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105"
          >
            <Mic size={24} /> Start Conversation
          </button>
        ) : (
          <button
            onClick={cleanup}
            className="flex items-center gap-3 px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105"
          >
            <MicOff size={24} /> End Session
          </button>
        )}
      </div>

      <div className="bg-slate-950/50 text-green-400 p-4 rounded-xl text-left font-mono text-sm h-32 overflow-y-auto shadow-inner border border-slate-800">
        {logs.length === 0 && <span className="text-slate-600">System logs...</span>}
        {logs.map((log, i) => (
          <div key={i}>> {log}</div>
        ))}
      </div>
    </div>
  );
};

export default LiveAudio;
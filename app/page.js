"use client";

import { useState } from 'react';
import { Sparkles, Code, Play } from 'lucide-react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedHtml, setGeneratedHtml] = useState('');
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate');
      setGeneratedHtml(data.html);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex h-screen bg-neutral-950 text-white overflow-hidden">
      {/* Left Panel - Input */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-neutral-900 border-r border-neutral-800 p-6 flex flex-col z-10 shadow-2xl relative">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">
            Nexus Builder
          </h1>
        </div>

        <div className="flex-1 flex flex-col gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-3">
              Describe your dream website
            </label>
            <textarea
              className="relative w-full h-48 bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-sm text-neutral-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none transition-shadow placeholder:text-neutral-600"
              placeholder="e.g. A sleek, dark-mode landing page for a SaaS startup specializing in AI analytics. Include a navbar, a hero section with a waiting list form, and a 3-column feature grid..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-white py-3.5 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-indigo-500/25 active:scale-[0.98]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                Generating...
              </span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Generate Website
              </>
            )}
          </button>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl">
              <span className="font-semibold block mb-1">Error</span>
              {error}
            </div>
          )}
        </div>

        <div className="mt-auto pt-6 border-t border-neutral-800">
           <div className="text-xs text-neutral-500 flex items-center gap-2 font-mono">
              <Code className="w-4 h-4" />
              ChatGPT + TailwindCSS
           </div>
        </div>
      </div>

      {/* Right Panel - Preview */}
      <div className="hidden md:flex flex-1 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-neutral-950 relative items-center justify-center p-6">
         {generatedHtml ? (
            <div className="w-full h-full bg-white rounded-xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden border border-neutral-800 flex flex-col transition-all duration-500 animate-in fade-in zoom-in-95">
               {/* Browser Chrome */}
               <div className="h-10 bg-neutral-100 flex items-center px-4 gap-2 border-b border-neutral-200">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="ml-4 flex-1 h-6 bg-white rounded-md border border-neutral-200 flex items-center px-3 text-[10px] text-neutral-400 font-mono">
                    nexus-ai-generated.local
                  </div>
               </div>
               {/* Resulting HTML */}
               <iframe
                 title="Generated Website"
                 srcDoc={generatedHtml}
                 className="flex-1 w-full border-none bg-white"
                 sandbox="allow-scripts allow-popups allow-forms"
               />
            </div>
         ) : (
            <div className="flex flex-col items-center text-neutral-700 animate-pulse">
               <Sparkles className="w-16 h-16 mb-4 opacity-50" />
               <p className="text-lg font-medium">Your creation awaits</p>
            </div>
         )}
      </div>
    </main>
  );
}

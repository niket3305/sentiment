/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  MessageSquare, 
  PieChart as PieChartIcon, 
  Frown, 
  Smile, 
  Meh, 
  Loader2, 
  AlertCircle, 
  Send,
  Zap,
  TrendingUp,
  LayoutDashboard,
  ShieldCheck,
  Search,
  LogOut
} from 'lucide-react';
import { analyzeComments, type AnalysisResult } from './services/geminiService';
import SentimentChart from './components/SentimentChart';
import WordCloud from './components/WordCloud';
import LoginPage from './components/LoginPage';
import { cn } from './lib/utils';

const DEMO_COMMENTS = [
  "This product is absolutely amazing! Saved me hours of work.",
  "The customer service was terrible. Nobody answered my call for 30 minutes.",
  "It's okay, nothing special but does the job.",
  "I hate the new update. The UI is so confusing now.",
  "Brilliant features, but a bit pricey compared to competitors.",
  "Total waste of money. Never buying from this brand again.",
  "Best purchase I've made this year! High quality and fast shipping.",
  "The app keeps crashing every time I try to upload a photo. Infuriating.",
  "Meh, it's just another social media tool. Nothing revolutionary.",
  "Outstanding support team! They solved my issue in minutes."
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const comments = inputText.split('\n').filter(c => c.trim().length > 0);
      const analysis = await analyzeComments(comments);
      setResult(analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadDemo = () => {
    setInputText(DEMO_COMMENTS.join('\n'));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setResult(null);
    setInputText('');
  };

  const stats = useMemo(() => {
    if (!result) return null;
    const { positive, negative, neutral } = result.overallSentiment;
    const total = positive + negative + neutral;
    return {
      posPercent: Math.round((positive / total) * 100),
      negPercent: Math.round((negative / total) * 100),
      neuPercent: Math.round((neutral / total) * 100),
      totalValue: total
    };
  }, [result]);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-white relative overflow-x-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 immersive-bg pointer-events-none z-0"></div>

      {/* Navigation */}
      <nav className="border-b border-slate-800/60 bg-[#02040a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]">
              <BarChart3 size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white uppercase leading-none">Sentilens 2026</h1>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1">Engine: Gemini 1.5 Flash // Active Monitoring</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Analysis Target</span>
              <span className="text-sm font-semibold text-indigo-400">@Social_Media_Pulse</span>
            </div>
            <div className="h-8 w-px bg-slate-800"></div>
            <div className="px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-green-400 uppercase tracking-tighter">Live Uplink</span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="p-2.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all border border-transparent hover:border-rose-500/20 group"
              title="Terminate Session"
            >
              <LogOut size={18} className="group-hover:rotate-12 transition-transform" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></div>
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Input Buffer</h2>
                </div>
                <button 
                  onClick={loadDemo}
                  className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded border border-indigo-500/20 transition-all uppercase tracking-wider"
                >
                  Load Mock Stream
                </button>
              </div>

              <div className="relative group">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste comments into buffer..."
                  className="w-full h-[400px] px-4 py-4 rounded-xl border border-slate-800/60 bg-black/40 focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none text-slate-300 placeholder:text-slate-600 font-mono text-sm leading-relaxed"
                />
                {!inputText && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10 group-focus-within:hidden">
                    <div className="text-center space-y-4">
                      <Zap size={48} className="mx-auto" />
                      <p className="text-sm font-bold uppercase tracking-widest">Awaiting Payload</p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !inputText.trim()}
                className={cn(
                  "w-full h-14 rounded-xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-lg active:scale-[0.98]",
                  isAnalyzing || !inputText.trim()
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
                    : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)] border border-indigo-400/30"
                )}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Processing with Flash 1.5
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Run Deep Analysis
                  </>
                )}
              </button>

              {error && (
                <div className="flex items-center gap-2 p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20 text-xs font-mono">
                  <AlertCircle size={14} />
                  ERROR: {error}
                </div>
              )}
            </motion.div>

            {/* Insight Module */}
            <div className="glass-card p-6 overflow-hidden relative border-indigo-500/20">
              <div className="relative z-10 space-y-3">
                <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <ShieldCheck size={14} />
                  Strategic Advisory
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium italic">
                  "Sentiment velocity peaked 14% higher than previous session. Proactive intervention recommended for identified negative vectors."
                </p>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                <TrendingUp size={120} />
              </div>
            </div>
          </div>

          {/* Right Column: Dashboard */}
          <div className="lg:col-span-8 space-y-6">
            {!result && !isAnalyzing && (
              <div className="h-full min-h-[600px] glass-card border-dashed flex flex-col items-center justify-center text-slate-600 p-12 text-center space-y-6">
                <div className="w-24 h-24 bg-slate-900/40 rounded-3xl flex items-center justify-center border border-slate-800/40 flex-shrink-0">
                  <LayoutDashboard size={48} className="text-slate-800" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-500 uppercase tracking-widest">Dashboard Offline</h3>
                  <p className="text-xs max-w-xs mx-auto font-mono text-slate-600 uppercase tracking-wider">
                    Uplink required. Populate input buffer with source material to initialize visualization.
                  </p>
                </div>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-full min-h-[600px] glass-card flex flex-col items-center justify-center p-12 text-center space-y-8">
                <div className="relative">
                  <div className="w-28 h-28 border-2 border-slate-800 border-t-indigo-600 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap size={32} className="text-indigo-500 animate-pulse" />
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-black text-white uppercase tracking-widest">Neural Mapping active</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto font-mono uppercase tracking-[0.15em]">
                    Flash 1.5 core is segmenting linguistic patterns and emotional vectors.
                  </p>
                </div>
                <div className="flex gap-3">
                  {[1, 2, 3, 4].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                      className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                    />
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {result && !isAnalyzing && (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Summary Metric Header */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-card p-6 bg-emerald-500/5 border-emerald-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Smile className="text-emerald-500" size={16} />
                        <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Positive Resonance</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-white">{stats?.posPercent}%</span>
                        <span className="text-xs font-mono text-emerald-500/80">Vector: UP</span>
                      </div>
                    </div>
                    <div className="glass-card p-6 bg-slate-500/5 border-slate-700/40 text-left">
                      <div className="flex items-center gap-2 mb-3">
                        <Meh className="text-slate-500" size={16} />
                        <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Neutral Zone</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-white">{stats?.neuPercent}%</span>
                        <span className="text-xs font-mono text-slate-500">Vector: STABLE</span>
                      </div>
                    </div>
                    <div className="glass-card p-6 bg-rose-500/5 border-rose-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Frown className="text-rose-500" size={16} />
                        <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Negative Friction</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-white">{stats?.negPercent}%</span>
                        <span className="text-xs font-mono text-rose-500/80">Vector: ALERT</span>
                      </div>
                    </div>
                  </div>

                  {/* Visualizations Grid */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <div className="glass-card p-8 flex flex-col items-center">
                      <div className="flex items-center justify-between w-full mb-8">
                        <div className="flex items-center gap-2">
                          <PieChartIcon className="text-indigo-500" size={18} />
                          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sentiment Scorecard</h3>
                        </div>
                        <span className="text-[10px] font-mono text-slate-600">SAMPLE SIZE: {stats?.totalValue}</span>
                      </div>
                      <SentimentChart data={result.overallSentiment} />
                    </div>

                    <div className="glass-card p-8 flex flex-col">
                      <div className="flex items-center gap-2 mb-8">
                        <AlertCircle className="text-rose-500" size={18} />
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Critical Phrase Cloud</h3>
                      </div>
                      <div className="flex-1 flex items-center justify-center min-h-[250px]">
                        <WordCloud phrases={result.negativePhrases} />
                      </div>
                    </div>
                  </div>

                  {/* Detailed Analysis Terminal */}
                  <div className="glass-card overflow-hidden">
                    <div className="p-4 bg-slate-900/60 border-b border-slate-800/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-indigo-400" />
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">Individual Comment Analysis</h3>
                      </div>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                        <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                        <div className="w-2 h-2 rounded-full bg-indigo-500/40"></div>
                      </div>
                    </div>
                    <div className="divide-y divide-slate-800/40 max-h-[500px] overflow-y-auto font-mono">
                      {result.individualAnalyses.map((analysis, idx) => (
                        <div key={idx} className="p-5 hover:bg-slate-900/40 transition-colors group">
                          <div className="flex items-start justify-between gap-6 mb-3">
                            <p className="text-xs text-slate-300 leading-normal italic">
                              "{analysis.comment}"
                            </p>
                            <span className={cn(
                              "text-[9px] font-black px-2 py-1 rounded border uppercase tracking-widest shrink-0",
                              analysis.sentiment === 'positive' && "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
                              analysis.sentiment === 'negative' && "bg-rose-500/10 border-rose-500/30 text-rose-400",
                              analysis.sentiment === 'neutral' && "bg-slate-500/10 border-slate-700/50 text-slate-500"
                            )}>
                              {analysis.sentiment}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-3 bg-slate-800 group-hover:bg-indigo-500/40 transition-colors"></div>
                            <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-tighter">
                              Reasoning: {analysis.reason}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <footer className="mt-12 px-8 py-6 bg-slate-900/80 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono text-slate-500 tracking-wider uppercase z-50">
        <div className="flex gap-8 mb-4 md:mb-0">
          <span>Session Sync: SR-2026-X</span>
          <span>Buffer Path: /sentiment/stream</span>
          <span>Latency: ~184ms</span>
        </div>
        <div className="text-indigo-400 font-black flex items-center gap-2">
          <div className="w-1 h-1 bg-indigo-500 animate-pulse"></div>
          Powered by Gemini 1.5 Flash Core
        </div>
      </footer>
    </div>
  );
}


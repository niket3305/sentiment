import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Lock, Mail, ArrowRight, BarChart3 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate authentication delay
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-200 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Immersive Background Effects */}
      <div className="absolute inset-0 immersive-bg pointer-events-none z-0"></div>
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        {/* Logo Branding */}
        <div className="text-center mb-10 space-y-3">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center text-white shadow-[0_0_30px_rgba(79,70,229,0.4)] border border-indigo-400/30"
          >
            <BarChart3 size={32} />
          </motion.div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-white uppercase">Sentilens</h1>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em]">Neural Brand Intelligence // v2.0</p>
          </div>
        </div>

        {/* Login Card */}
        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"></div>
          
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Shield className="text-indigo-400" size={20} />
              Security Uplink
            </h2>
            <p className="text-xs text-slate-400 font-medium mt-1">Authorized personnel only. Data stream encrypted.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Access Protocol (Email)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@sentilens.io"
                  className="w-full bg-black/40 border border-slate-800 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 rounded-xl py-3 pl-12 pr-4 text-sm text-slate-200 outline-none transition-all font-mono"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Access Key (Password)</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-slate-800 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 rounded-xl py-3 pl-12 pr-4 text-sm text-slate-200 outline-none transition-all font-mono"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all active:scale-[0.98]",
                isLoading 
                  ? "bg-slate-800 text-slate-500 border border-slate-700/50 cursor-wait"
                  : "bg-indigo-600 text-white hover:bg-indigo-500 border border-indigo-400/30 shadow-[0_0_20px_rgba(79,70,229,0.3)]"
              )}
            >
              {isLoading ? (
                <>
                  <Zap className="animate-spin" size={16} />
                  Establishing Link...
                </>
              ) : (
                <>
                  Initialize Session
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-800/60 flex items-center justify-between">
            <a href="#" className="text-[10px] font-mono text-slate-500 hover:text-indigo-400 transition-colors uppercase tracking-wider">Trouble Logging In?</a>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/20"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/40"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
            </div>
          </div>
        </div>

        {/* System Status Footer */}
        <div className="mt-10 flex items-center justify-center gap-6 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-slate-500">Server Status</span>
            <span className="text-[10px] font-mono text-emerald-500">OPERATIONAL</span>
          </div>
          <div className="h-6 w-px bg-slate-800"></div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-slate-500">Encryption</span>
            <span className="text-[10px] font-mono text-indigo-400">AES-4096</span>
          </div>
          <div className="h-6 w-px bg-slate-800"></div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-slate-500">Region</span>
            <span className="text-[10px] font-mono text-slate-400">GLOBAL</span>
          </div>
        </div>
      </motion.div>

      {/* Decorative Floating Elements */}
      <div className="absolute top-1/4 right-[10%] opacity-20 hidden lg:block">
        <div className="w-32 h-32 border border-slate-800 rounded-full animate-[spin_20s_linear_infinite]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
        </div>
      </div>
    </div>
  );
}

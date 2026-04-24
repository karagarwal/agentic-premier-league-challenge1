
import { Shield, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 glass-card mb-6">
      <div className="flex items-center gap-3">
        <div className="p-2 accent-gradient rounded-lg">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">SmartVenue AI</h1>
          <p className="text-xs text-zinc-400">Real-time Coordination Engine</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm border border-emerald-500/20">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Live Event: Super Bowl LXI
        </div>
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <Shield className="w-5 h-5 text-zinc-400" />
        </button>
      </div>
    </header>
  );
}

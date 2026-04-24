
'use client';

import { motion } from 'framer-motion';
import { ZoneData } from '@/lib/simulation';

interface HeatmapProps {
  zones: ZoneData[];
}

export default function Heatmap({ zones }: HeatmapProps) {
  return (
    <div className="glass-card p-6 h-full">
      <h3 className="text-sm font-medium text-zinc-400 mb-6 uppercase tracking-wider">Crowd Density Map</h3>
      <div className="grid grid-cols-2 gap-4 aspect-square md:aspect-auto md:h-[400px]">
        {zones.map((zone) => (
          <motion.div
            key={zone.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-xl overflow-hidden group cursor-pointer"
            style={{
              backgroundColor: `rgba(99, 102, 241, ${zone.density / 150})`,
              border: `1px solid rgba(99, 102, 241, ${zone.density / 100})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              <span className="text-sm font-semibold text-white mb-1">{zone.name}</span>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${zone.density}%` }}
                    className={`h-full ${zone.density > 80 ? 'bg-rose-500' : 'bg-emerald-400'}`}
                  />
                </div>
                <span className="text-xs font-mono text-zinc-400">{zone.density}%</span>
              </div>
            </div>
            
            {zone.density > 80 && (
              <div className="absolute top-2 right-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
      <div className="mt-6 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
        <span>STADIUM SOUTH</span>
        <span>STADIUM NORTH</span>
      </div>
    </div>
  );
}

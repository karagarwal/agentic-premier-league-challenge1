
'use client';

import { motion } from 'framer-motion';
import { POIData } from '@/lib/simulation';
import { Utensils, User, ShoppingBag, DoorOpen, Clock } from 'lucide-react';

const icons = {
  food: Utensils,
  restroom: User,
  merch: ShoppingBag,
  gate: DoorOpen,
};

interface QueueListProps {
  pois: POIData[];
}

export default function QueueList({ pois }: QueueListProps) {
  return (
    <div className="glass-card p-6 h-full">
      <h3 className="text-sm font-medium text-zinc-400 mb-6 uppercase tracking-wider">Live Wait Times</h3>
      <div className="space-y-4">
        {pois.map((poi, idx) => {
          const Icon = icons[poi.type];
          return (
            <motion.div
              key={poi.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${poi.status === 'busy' ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-medium">{poi.name}</h4>
                  <p className="text-[10px] text-zinc-500 capitalize">{poi.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <Clock className="w-3 h-3 text-zinc-500" />
                  <span className="text-sm font-mono">{poi.waitTime}m</span>
                </div>
                <div className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-tighter ${poi.status === 'busy' ? 'badge-busy' : 'badge-open'}`}>
                  {poi.status}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}


'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, ArrowRight, Info } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ZoneData, POIData } from '@/lib/simulation';

interface AIAssistantProps {
  zones: ZoneData[];
  pois: POIData[];
}

interface Insight {
  id: string;
  type: 'alert' | 'suggestion' | 'info';
  message: string;
  action?: string;
}

export default function AIAssistant({ zones, pois }: AIAssistantProps) {
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    // Basic Heuristics to simulate "AI Agent" intelligence
    const newInsights: Insight[] = [];

    // Check for high density zones
    const crowdedZone = zones.find(z => z.density > 80);
    if (crowdedZone) {
      newInsights.push({
        id: 'i1',
        type: 'alert',
        message: `${crowdedZone.name} is reaching capacity. Suggest re-routing attendees to the West Gallery.`,
        action: 'Deploy Marshals'
      });
    }

    // Check for efficient food stands
    const fastFood = pois.find(p => p.type === 'food' && p.waitTime < 10);
    if (fastFood) {
      newInsights.push({
        id: 'i2',
        type: 'suggestion',
        message: `Promotion Opportunity: ${fastFood.name} has low wait times. Send push notification to nearby zones?`,
        action: 'Send Promo'
      });
    }

    // Restroom optimization
    const busyRestroom = pois.find(p => p.type === 'restroom' && p.waitTime > 10);
    const freeRestroom = pois.find(p => p.type === 'restroom' && p.waitTime < 5);
    if (busyRestroom && freeRestroom) {
      newInsights.push({
        id: 'i3',
        type: 'suggestion',
        message: `Restroom North is clear. Suggesting dynamic signage update to divert from Restroom South.`,
        action: 'Update Signage'
      });
    }

    setInsights(newInsights);
  }, [zones, pois]);

  return (
    <div className="glass-card flex flex-col h-full overflow-hidden border-indigo-500/20">
      <div className="p-6 border-b border-white/5 flex items-center justify-between bg-indigo-500/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <h3 className="font-semibold text-indigo-100">Venue AI Agent</h3>
        </div>
        <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence mode="popLayout">
          {insights.map((insight) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 rounded-xl border ${
                insight.type === 'alert' ? 'bg-rose-500/5 border-rose-500/20' : 'bg-indigo-500/5 border-indigo-500/20'
              }`}
            >
              <div className="flex gap-3">
                <div className={`mt-1 ${insight.type === 'alert' ? 'text-rose-400' : 'text-indigo-400'}`}>
                  <Info className="w-4 h-4" />
                </div>
                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {insight.message}
                  </p>
                  {insight.action && (
                    <button className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-md transition-colors">
                      {insight.action}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-black/20 text-center">
        <p className="text-[10px] text-zinc-500 font-mono italic">
          Monitoring 48 active sensors...
        </p>
      </div>
    </div>
  );
}


'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Heatmap from '@/components/Heatmap';
import QueueList from '@/components/QueueList';
import AIAssistant from '@/components/AIAssistant';
import { getSimulatedData, ZoneData, POIData } from '@/lib/simulation';

export default function Home() {
  const [data, setData] = useState<{ zones: ZoneData[]; pois: POIData[] } | null>(null);

  useEffect(() => {
    // Initial load
    setData(getSimulatedData());

    // Update simulation every 5 seconds to show "live" updates
    const interval = setInterval(() => {
      setData(prev => {
        if (!prev) return getSimulatedData();
        return {
          ...prev,
          zones: prev.zones.map(z => ({
            ...z,
            density: Math.max(10, Math.min(100, z.density + (Math.random() * 10 - 5)))
          })),
          pois: prev.pois.map(p => ({
            ...p,
            waitTime: Math.max(1, Math.min(30, p.waitTime + Math.floor(Math.random() * 3 - 1)))
          }))
        };
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!data) return null;

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-[1400px] mx-auto">
      <Header />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Map and Queues */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-1">
              <Heatmap zones={data.zones} />
            </div>
            <div className="md:col-span-1">
              <QueueList pois={data.pois} />
            </div>
          </div>
          
          <div className="glass-card p-6 flex items-center justify-between bg-indigo-500/5 border-indigo-500/20">
            <div>
              <h4 className="text-sm font-semibold">Coordination Status</h4>
              <p className="text-xs text-zinc-400">All systems operational. 12 staff members on standby.</p>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold">WIFI: 92%</div>
              <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold">HVAC: 22°C</div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Assistant */}
        <div className="lg:col-span-4 h-[600px] lg:h-auto">
          <AIAssistant zones={data.zones} pois={data.pois} />
        </div>
      </div>
    </main>
  );
}

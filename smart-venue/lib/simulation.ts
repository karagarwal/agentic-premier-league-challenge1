
export interface ZoneData {
  id: string;
  name: string;
  density: number; // 0 to 100
  capacity: number;
}

export interface POIData {
  id: string;
  name: string;
  type: 'food' | 'restroom' | 'merch' | 'gate';
  waitTime: number; // in minutes
  status: 'open' | 'closed' | 'busy';
  location: { x: number; y: number };
}

export const VENUE_ZONES: ZoneData[] = [
  { id: 'z1', name: 'North Stand', density: 45, capacity: 5000 },
  { id: 'z2', name: 'South Stand', density: 88, capacity: 5000 },
  { id: 'z3', name: 'East Gallery', density: 62, capacity: 3000 },
  { id: 'z4', name: 'West Gallery', density: 30, capacity: 3000 },
  { id: 'z5', name: 'Main Concourse', density: 75, capacity: 8000 },
];

export const VENUE_POIS: POIData[] = [
  { id: 'p1', name: 'Pizza Gate', type: 'food', waitTime: 15, status: 'busy', location: { x: 20, y: 30 } },
  { id: 'p2', name: 'Burger Hub', type: 'food', waitTime: 5, status: 'open', location: { x: 70, y: 30 } },
  { id: 'p3', name: 'Restroom North', type: 'restroom', waitTime: 2, status: 'open', location: { x: 10, y: 10 } },
  { id: 'p4', name: 'Restroom South', type: 'restroom', waitTime: 12, status: 'busy', location: { x: 90, y: 90 } },
  { id: 'p5', name: 'Gate 4 Entry', type: 'gate', waitTime: 20, status: 'busy', location: { x: 50, y: 95 } },
  { id: 'p6', name: 'Merch Store', type: 'merch', waitTime: 8, status: 'open', location: { x: 50, y: 50 } },
];

export function getSimulatedData() {
  // In a real app, this would fetch from an API or websocket
  return {
    zones: VENUE_ZONES,
    pois: VENUE_POIS,
    timestamp: new Date().toISOString(),
  };
}

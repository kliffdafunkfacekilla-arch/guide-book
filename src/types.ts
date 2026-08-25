export interface Chapter {
  id: number;
  title: string;
  era: string;
  location: string;
  content: string[];
  audioMood: 'primordial' | 'sky_cities' | 'sundering' | 'wildwood';
  soundscapeDescription: string;
  visualType: 'nebula' | 'spires' | 'sundering' | 'forest';
  imgUrl: string;
}

export interface Faction {
  id: string;
  name: string;
  title: string;
  alignment: string;
  description: string;
  history: string;
  leader: string;
  baseOfPower: string;
  imgUrl: string;
  activeEvent: {
    title: string;
    description: string;
    dangerLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  };
  colorTheme: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  coords: { x: number; y: number }; // SVG coordinates for the map
}

export interface MapEvent {
  id: string;
  title: string;
  factionId: string;
  location: string;
  description: string;
  type: 'quest' | 'anomaly' | 'conflict' | 'ceremony';
  severity: 'minor' | 'moderate' | 'major';
  coords: { x: number; y: number };
}

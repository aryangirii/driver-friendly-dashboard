export interface Vessel {
  id: number;
  lat: number;
  lon: number;
  active: boolean;
  sos: boolean;
  speed: number;
  direction: number;
  flame: boolean;
  mq5_raw: number;
  tilt_level: number;
  pitch_angle: number;
  created_at?: string;
}

export interface VesselAlert {
  type: 'sos' | 'flame' | 'gas' | 'tilt';
  vessel: Vessel;
  timestamp: Date;
}

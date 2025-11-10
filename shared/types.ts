export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
// Aegis Network Sentinel Types
export type DeviceType = 'router' | 'laptop' | 'phone' | 'iot' | 'server' | 'unknown';
export type DeviceStatus = 'Secure' | 'Warning' | 'Compromised';
export type ConnectionType = 'Ethernet' | 'WiFi';
export interface Device {
  id: string;
  name: string;
  ipAddress: string;
  macAddress: string;
  type: DeviceType;
  status: DeviceStatus;
  connectionType: ConnectionType;
  lastSeen: number; // epoch millis
}
export type NetworkEventLevel = 'info' | 'warning' | 'critical';
export interface NetworkEvent {
  id: string;
  timestamp: number; // epoch millis
  level: NetworkEventLevel;
  message: string;
  deviceId?: string;
}
export interface TrafficDataPoint {
  time: number; // epoch millis
  upload: number; // Mbps
  download: number; // Mbps
}
export interface InitialNetworkState {
  devices: Device[];
  events: NetworkEvent[];
  traffic: TrafficDataPoint[];
}
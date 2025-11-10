import type { Device, DeviceType, NetworkEvent, TrafficDataPoint } from '@shared/types';
const deviceNames = {
  laptop: ['MacBook-Pro', 'ThinkPad-X1', 'Dell-XPS', 'Surface-Book'],
  phone: ['iPhone-15', 'Pixel-8-Pro', 'Galaxy-S24', 'OnePlus-12'],
  iot: ['Smart-Bulb', 'Nest-Cam', 'Sonos-Speaker', 'Smart-Plug'],
  server: ['NAS-Drive', 'Plex-Server', 'Home-Assistant', 'Dev-Server'],
  unknown: ['Unknown-Device', 'Generic-Device', 'ESP32-Board'],
};
const macAddressPrefixes = ['00:1A:2B', '3C:4D:5E', '6F:7A:8B', '9C:AD:BE'];
function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
function generateMAC(): string {
  const prefix = getRandomElement(macAddressPrefixes);
  const suffix = Array.from({ length: 3 }, () =>
    Math.floor(Math.random() * 256)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase()
  ).join(':');
  return `${prefix}:${suffix}`;
}
function generateIP(existingIPs: string[]): string {
  let ip;
  do {
    ip = `192.168.1.${Math.floor(Math.random() * 253) + 2}`;
  } while (existingIPs.includes(ip));
  return ip;
}
export function createMockDevice(existingIPs: string[]): Device {
  const type: DeviceType = getRandomElement(['laptop', 'phone', 'iot', 'server', 'unknown']);
  const name = getRandomElement(deviceNames[type] || deviceNames.unknown);
  const ipAddress = generateIP(existingIPs);
  return {
    id: `device-${crypto.randomUUID()}`,
    name,
    ipAddress,
    macAddress: generateMAC(),
    type,
    status: Math.random() > 0.1 ? 'Secure' : 'Warning',
    connectionType: 'WiFi',
    lastSeen: Date.now(),
  };
}
export function generateTrafficDataPoint(lastPoint?: TrafficDataPoint): TrafficDataPoint {
  const baseUpload = Math.random() * 5 + 1;
  const baseDownload = Math.random() * 20 + 10;
  const uploadSpike = Math.random() > 0.95 ? Math.random() * 20 : 0;
  const downloadSpike = Math.random() > 0.9 ? Math.random() * 100 : 0;
  return {
    time: Date.now(),
    upload: parseFloat((baseUpload + uploadSpike).toFixed(2)),
    download: parseFloat((baseDownload + downloadSpike).toFixed(2)),
  };
}
const eventTemplates = [
  { level: 'info', message: 'Successfully updated firewall rules on {deviceName}.' },
  { level: 'info', message: 'Device {deviceName} connected to network.' },
  { level: 'warning', message: 'Suspicious outbound traffic to {ip} from {deviceName}.' },
  { level: 'warning', message: 'Multiple failed login attempts on {deviceName}.' },
  { level: 'critical', message: 'Malware signature detected on {deviceName}! Device quarantined.' },
  { level: 'critical', message: 'Potential MITM attack detected on the network.' },
];
export function generateNetworkEvent(devices: Device[]): NetworkEvent {
  const template = getRandomElement(eventTemplates);
  const device = devices.length > 0 ? getRandomElement(devices) : null;
  let message = template.message;
  if (device) {
    message = message.replace('{deviceName}', `"${device.name}"`);
  }
  message = message.replace('{ip}', `104.22.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`);
  return {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    level: template.level,
    message,
    deviceId: device?.id,
  };
}
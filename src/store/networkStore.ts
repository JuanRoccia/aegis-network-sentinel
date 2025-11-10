import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { Device, NetworkEvent, TrafficDataPoint, InitialNetworkState } from '@shared/types';
const MAX_TRAFFIC_POINTS = 50;
const MAX_EVENTS = 100;
export type NetworkState = {
  devices: Device[];
  events: NetworkEvent[];
  trafficData: TrafficDataPoint[];
  isScanning: boolean;
  lastScan: number | null;
};
export type NetworkActions = {
  setInitialState: (initialState: InitialNetworkState) => void;
  addDevice: (device: Device) => void;
  updateDevice: (device: Partial<Device> & { id: string }) => void;
  addEvent: (event: NetworkEvent) => void;
  addTrafficData: (dataPoint: TrafficDataPoint) => void;
  startScan: () => void;
  stopScan: () => void;
};
export const useNetworkStore = create<NetworkState & NetworkActions>()(
  immer((set) => ({
    devices: [],
    events: [],
    trafficData: [],
    isScanning: false,
    lastScan: null,
    setInitialState: (initialState) =>
      set((state) => {
        state.devices = initialState.devices;
        state.events = initialState.events;
        state.trafficData = initialState.traffic;
      }),
    addDevice: (device) =>
      set((state) => {
        state.devices.push(device);
      }),
    updateDevice: (deviceUpdate) =>
      set((state) => {
        const device = state.devices.find((d) => d.id === deviceUpdate.id);
        if (device) {
          Object.assign(device, deviceUpdate);
        }
      }),
    addEvent: (event) =>
      set((state) => {
        state.events.unshift(event);
        if (state.events.length > MAX_EVENTS) {
          state.events.pop();
        }
      }),
    addTrafficData: (dataPoint) =>
      set((state) => {
        state.trafficData.push(dataPoint);
        if (state.trafficData.length > MAX_TRAFFIC_POINTS) {
          state.trafficData.shift();
        }
      }),
    startScan: () =>
      set((state) => {
        state.isScanning = true;
        state.lastScan = Date.now();
      }),
    stopScan: () =>
      set((state) => {
        state.isScanning = false;
      }),
  }))
);
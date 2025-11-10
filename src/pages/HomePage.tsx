import React, { useEffect, useState } from 'react';
import { useNetworkStore } from '@/store/networkStore';
import { api } from '@/lib/api-client';
import { createMockDevice, generateNetworkEvent, generateTrafficDataPoint } from '@/lib/simulation';
import { AlertFeed } from '@/components/dashboard/AlertFeed';
import { DeviceList } from '@/components/dashboard/DeviceList';
import { LiveTrafficChart } from '@/components/dashboard/LiveTrafficChart';
import { NetworkMap } from '@/components/dashboard/NetworkMap';
import { Button } from '@/components/ui/button';
import { Toaster, toast } from '@/components/ui/sonner';
import { Loader2, ShieldCheck } from 'lucide-react';
import type { InitialNetworkState } from '@shared/types';
export function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const { setInitialState, addDevice, addEvent, addTrafficData, startScan, stopScan } = useNetworkStore.getState();
  const isScanning = useNetworkStore((state) => state.isScanning);
  const devices = useNetworkStore((state) => state.devices);
  useEffect(() => {
    document.documentElement.classList.add('dark');
    const fetchInitialData = async () => {
      try {
        const data = await api<InitialNetworkState>('/api/network-scan/initial');
        setInitialState(data);
        startScan();
      } catch (error) {
        console.error("Failed to fetch initial network state:", error);
        toast.error("Could not connect to the Sentinel service.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchInitialData();
    return () => {
      stopScan();
      document.documentElement.classList.remove('dark');
    };
  }, [setInitialState, startScan, stopScan]);
  useEffect(() => {
    if (!isScanning) return;
    const simulationInterval = setInterval(() => {
      // Add new traffic data
      addTrafficData(generateTrafficDataPoint());
      // Potentially add a new device
      if (Math.random() < 0.05) {
        const currentIPs = useNetworkStore.getState().devices.map(d => d.ipAddress);
        const newDevice = createMockDevice(currentIPs);
        addDevice(newDevice);
        addEvent({
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          level: 'info',
          message: `New device "${newDevice.name}" detected on the network.`,
          deviceId: newDevice.id,
        });
      }
      // Potentially generate a new event
      if (Math.random() < 0.15) {
        addEvent(generateNetworkEvent(devices));
      }
    }, 2000); // Update every 2 seconds
    return () => clearInterval(simulationInterval);
  }, [isScanning, addTrafficData, addDevice, addEvent, devices]);
  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-dark-bg text-foreground">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-cyber-blue" />
          <h1 className="text-2xl font-medium">Initializing Aegis Sentinel...</h1>
          <p className="text-muted-foreground">Establishing secure connection...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-dark-bg text-foreground font-sans">
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25px 25px, rgba(59, 130, 246, 0.5) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(59, 130, 246, 0.5) 2%, transparent 0%)',
          backgroundSize: '100px 100px',
        }}
      />
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white tracking-wider">Aegis Network Sentinel</h1>
              <p className="text-muted-foreground mt-1">Real-time network security simulation</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant={isScanning ? 'destructive' : 'default'}
                onClick={isScanning ? stopScan : startScan}
                className="bg-cyber-blue hover:bg-cyber-blue/90 text-white shadow-glow"
              >
                {isScanning ? 'Stop Scan' : 'Start Scan'}
              </Button>
            </div>
          </header>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <NetworkMap />
              <DeviceList />
            </div>
            {/* Right Column */}
            <div className="lg:col-span-1 space-y-6 md:space-y-8">
              <AlertFeed />
            </div>
          </div>
          {/* Bottom Row */}
          <div className="mt-6 md:mt-8">
            <LiveTrafficChart />
          </div>
          <footer className="mt-12 text-center text-muted-foreground/60 text-sm">
            <p>
              DISCLAIMER: This is a simulation for educational and awareness purposes only. No real network scanning is performed.
            </p>
            <p className="mt-2">Built with ❤️ at Cloudflare</p>
          </footer>
        </div>
      </main>
      <Toaster theme="dark" richColors closeButton />
    </div>
  );
}
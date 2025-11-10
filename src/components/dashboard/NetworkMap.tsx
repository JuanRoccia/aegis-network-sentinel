import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, Smartphone, Router, Server, HelpCircle, Wifi } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useNetworkStore } from '@/store/networkStore';
import { cn } from '@/lib/utils';
import type { Device, DeviceType } from '@shared/types';
const deviceIcons: Record<DeviceType, React.ElementType> = {
  router: Router,
  laptop: Laptop,
  phone: Smartphone,
  server: Server,
  iot: Wifi,
  unknown: HelpCircle,
};
const DeviceNode = ({ device, index, total }: { device: Device; index: number; total: number }) => {
  const Icon = deviceIcons[device.type] || HelpCircle;
  // Avoid division by zero if there's only one device
  const angle = total > 1 ? (index / (total - 1)) * 2 * Math.PI : 0;
  const radius = Math.min(200, 120 + (total - 1) * 5);
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.2 + index * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
    >
      <line x1="0" y1="0" x2={x} y2={y} stroke="rgba(59, 130, 246, 0.3)" />
      <TooltipProvider delayDuration={100}>
        <Tooltip>
          <TooltipTrigger asChild>
            <g transform={`translate(${x}, ${y})`}>
              <motion.circle
                cx="0"
                cy="0"
                r="24"
                fill="rgb(17, 24, 39)"
                stroke="rgb(59, 130, 246)"
                strokeWidth="2"
                whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgb(59, 130, 246)' }}
              />
              <Icon className="text-cyber-blue" x="-12" y="-12" width="24" height="24" />
            </g>
          </TooltipTrigger>
          <TooltipContent className="bg-dark-bg border-cyber-blue/50 text-foreground">
            <div className="font-bold">{device.name}</div>
            <div className="text-sm text-muted-foreground">{device.ipAddress}</div>
            <div className="text-xs font-mono">{device.macAddress}</div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </motion.g>
  );
};
export function NetworkMap() {
  const devices = useNetworkStore((state) => state.devices);
  const router = devices.find((d) => d.type === 'router');
  const otherDevices = devices.filter((d) => d.type !== 'router');
  return (
    <Card className="h-[500px] flex flex-col bg-dark-bg/50 backdrop-blur-sm border-white/10">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-cyber-blue flex items-center gap-2">
          <Wifi className="h-5 w-5" />
          <span>Network Map</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        <svg width="100%" height="100%" viewBox="-250 -250 500 500">
          <g>
            {router && (
              <motion.g
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
              >
                <motion.circle
                  cx="0"
                  cy="0"
                  r="40"
                  fill="rgb(59, 130, 246)"
                  animate={{
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      '0 0 20px rgba(59, 130, 246, 0.4)',
                      '0 0 30px rgba(59, 130, 246, 0.6)',
                      '0 0 20px rgba(59, 130, 246, 0.4)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <Router className="text-white" x="-20" y="-20" width="40" height="40" />
              </motion.g>
            )}
            {otherDevices.map((device, index) => (
              <DeviceNode key={device.id} device={device} index={index} total={otherDevices.length} />
            ))}
          </g>
        </svg>
      </CardContent>
    </Card>
  );
}
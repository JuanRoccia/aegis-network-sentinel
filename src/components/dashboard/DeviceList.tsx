import React from 'react';
import { Laptop, Smartphone, Router, Server, HelpCircle, Wifi, Cable } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useNetworkStore } from '@/store/networkStore';
import { cn } from '@/lib/utils';
import type { Device, DeviceStatus, DeviceType } from '@shared/types';
const deviceIcons: Record<DeviceType, React.ElementType> = {
  router: Router,
  laptop: Laptop,
  phone: Smartphone,
  server: Server,
  iot: Wifi,
  unknown: HelpCircle,
};
const statusColors: Record<DeviceStatus, string> = {
  Secure: 'bg-secure-green',
  Warning: 'bg-yellow-400',
  Compromised: 'bg-red-500',
};
const DeviceRow = React.memo(({ device }: { device: Device }) => {
  const Icon = deviceIcons[device.type] || HelpCircle;
  const ConnectionIcon = device.connectionType === 'WiFi' ? Wifi : Cable;
  return (
    <TableRow className="border-white/10 hover:bg-white/5">
      <TableCell>
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-cyber-blue" />
          <span className="font-medium">{device.name}</span>
        </div>
      </TableCell>
      <TableCell className="font-mono text-muted-foreground">{device.ipAddress}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <div className={cn('h-2.5 w-2.5 rounded-full', statusColors[device.status])} />
          <span
            className={cn(
              'text-sm',
              device.status === 'Secure' && 'text-secure-green',
              device.status === 'Warning' && 'text-yellow-400',
              device.status === 'Compromised' && 'text-red-500'
            )}
          >
            {device.status}
          </span>
        </div>
      </TableCell>
      <TableCell className="text-center">
        <Badge variant="outline" className="border-cyber-blue/50 text-cyber-blue bg-cyber-blue/10">
          <ConnectionIcon className="h-4 w-4 mr-1.5" />
          {device.connectionType}
        </Badge>
      </TableCell>
    </TableRow>
  );
});
DeviceRow.displayName = 'DeviceRow';
export function DeviceList() {
  const devices = useNetworkStore((state) => state.devices);
  return (
    <Card className="bg-dark-bg/50 backdrop-blur-sm border-white/10">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-cyber-blue flex items-center gap-2">
          <Laptop className="h-5 w-5" />
          <span>Connected Devices</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead>Device</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Connection</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {devices.map((device) => (
              <DeviceRow key={device.id} device={device} />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
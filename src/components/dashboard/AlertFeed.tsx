import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useNetworkStore } from '@/store/networkStore';
import { cn } from '@/lib/utils';
import type { NetworkEvent, NetworkEventLevel } from '@shared/types';
const levelConfig: Record<
  NetworkEventLevel,
  { icon: React.ElementType; color: string; bgColor: string }
> = {
  info: { icon: Info, color: 'text-cyber-blue', bgColor: 'bg-cyber-blue/10' },
  warning: { icon: AlertTriangle, color: 'text-yellow-400', bgColor: 'bg-yellow-400/10' },
  critical: { icon: ShieldAlert, color: 'text-red-500', bgColor: 'bg-red-500/10' },
};
const AlertItem = React.memo(({ event }: { event: NetworkEvent }) => {
  const { icon: Icon, color, bgColor } = levelConfig[event.level];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex items-start gap-3 p-3 rounded-lg transition-colors hover:bg-white/5"
    >
      <div className={cn('mt-1 flex-shrink-0 rounded-full p-1.5', bgColor)}>
        <Icon className={cn('h-4 w-4', color)} />
      </div>
      <div className="flex-grow">
        <p className="text-sm text-foreground">{event.message}</p>
        <p className="text-xs text-muted-foreground">
          {new Date(event.timestamp).toLocaleTimeString()}
        </p>
      </div>
    </motion.div>
  );
});
AlertItem.displayName = 'AlertItem';
export function AlertFeed() {
  const events = useNetworkStore((state) => state.events);
  return (
    <Card className="h-full flex flex-col bg-dark-bg/50 backdrop-blur-sm border-white/10">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-cyber-blue flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          <span>Security Alert Feed</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow p-0 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 pt-0 space-y-1">
            {events.map((event) => (
              <AlertItem key={event.id} event={event} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
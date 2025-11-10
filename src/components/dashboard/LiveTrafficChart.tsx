import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNetworkStore } from '@/store/networkStore';
import { ArrowDown, ArrowUp } from 'lucide-react';
export function LiveTrafficChart() {
  const trafficData = useNetworkStore((state) => state.trafficData);
  const latestData = trafficData[trafficData.length - 1] || { download: 0, upload: 0 };
  return (
    <Card className="bg-dark-bg/50 backdrop-blur-sm border-white/10">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium text-cyber-blue">Live Network Traffic</CardTitle>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center text-secure-green">
            <ArrowDown className="h-4 w-4 mr-1" />
            <span>{latestData.download.toFixed(2)} Mbps</span>
          </div>
          <div className="flex items-center text-yellow-400">
            <ArrowUp className="h-4 w-4 mr-1" />
            <span>{latestData.upload.toFixed(2)} Mbps</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="h-60 p-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={trafficData}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <defs>
              <linearGradient id="colorDownload" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(34, 197, 94)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="rgb(34, 197, 94)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis
              dataKey="time"
              tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              stroke="rgba(255, 255, 255, 0.5)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis stroke="rgba(255, 255, 255, 0.5)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(17, 24, 39, 0.8)',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                color: '#fff',
              }}
              labelFormatter={(label) => new Date(label).toLocaleTimeString()}
            />
            <Area
              type="monotone"
              dataKey="download"
              stroke="rgb(34, 197, 94)"
              fillOpacity={1}
              fill="url(#colorDownload)"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="upload"
              stroke="#facc15"
              fillOpacity={1}
              fill="url(#colorUpload)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
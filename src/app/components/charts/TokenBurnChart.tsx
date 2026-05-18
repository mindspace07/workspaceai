'use client';
import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';

const data = [
  { day: 'Apr 16', tokens: 68000, budget: 106667 },
  { day: 'Apr 17', tokens: 92000, budget: 106667 },
  { day: 'Apr 18', tokens: 74000, budget: 106667 },
  { day: 'Apr 19', tokens: 115000, budget: 106667 },
  { day: 'Apr 20', tokens: 88000, budget: 106667 },
  { day: 'Apr 21', tokens: 61000, budget: 106667 },
  { day: 'Apr 22', tokens: 54000, budget: 106667 },
  { day: 'Apr 23', tokens: 127000, budget: 106667 },
  { day: 'Apr 24', tokens: 143000, budget: 106667 },
  { day: 'Apr 25', tokens: 98000, budget: 106667 },
  { day: 'Apr 26', tokens: 134000, budget: 106667 },
  { day: 'Apr 27', tokens: 156000, budget: 106667 },
  { day: 'Apr 28', tokens: 112000, budget: 106667 },
  { day: 'Apr 29', tokens: 89000, budget: 106667 },
  { day: 'Apr 30', tokens: 167000, budget: 106667 },
  { day: 'May 1', tokens: 145000, budget: 106667 },
  { day: 'May 2', tokens: 178000, budget: 106667 },
  { day: 'May 3', tokens: 134000, budget: 106667 },
  { day: 'May 4', tokens: 91000, budget: 106667 },
  { day: 'May 5', tokens: 82000, budget: 106667 },
  { day: 'May 6', tokens: 195000, budget: 106667 },
  { day: 'May 7', tokens: 212000, budget: 106667 },
  { day: 'May 8', tokens: 189000, budget: 106667 },
  { day: 'May 9', tokens: 224000, budget: 106667 },
  { day: 'May 10', tokens: 198000, budget: 106667 },
  { day: 'May 11', tokens: 167000, budget: 106667 },
  { day: 'May 12', tokens: 145000, budget: 106667 },
  { day: 'May 13', tokens: 231000, budget: 106667 },
  { day: 'May 14', tokens: 248000, budget: 106667 },
  { day: 'May 15', tokens: 219000, budget: 106667 },
];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-elevated shadow-modal px-3 py-2 text-xs">
      <p className="text-muted-foreground mb-1 font-500">{label}</p>
      <p className="text-foreground font-600">{Number(payload[0]?.value).toLocaleString()} tokens</p>
      {payload[0]?.value > 106667 && (
        <p className="text-danger text-[10px] mt-0.5">↑ Over daily budget</p>
      )}
    </div>
  );
}

export default function TokenBurnChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="tokenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--warning)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--warning)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="day"
          tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          interval={4}
        />
        <YAxis
          tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
        />
        <ReferenceLine y={106667} stroke="var(--danger)" strokeDasharray="4 4" strokeOpacity={0.5} />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="tokens"
          stroke="var(--warning)"
          strokeWidth={1.5}
          fill="url(#tokenGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
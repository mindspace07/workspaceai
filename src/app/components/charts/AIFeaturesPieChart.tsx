'use client';
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Chat Assistant', value: 38 },
  { name: 'Doc Summarize', value: 24 },
  { name: 'Smart Rewrite', value: 18 },
  { name: 'Task Gen', value: 12 },
  { name: 'Knowledge Q&A', value: 8 },
];

const COLORS = ['var(--primary)', 'var(--accent)', 'var(--success)', 'var(--warning)', 'var(--muted-foreground)'];

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-elevated shadow-modal px-3 py-2 text-xs">
      <p className="font-600 text-foreground">{payload[0].name}</p>
      <p className="text-muted-foreground">{payload[0].value}% of requests</p>
    </div>
  );
}

export default function AIFeaturesPieChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={45}
          outerRadius={75}
          paddingAngle={3}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}
'use client';
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,  } from 'recharts';

const data = [
  { week: 'Mar W3', created: 312, edited: 890, archived: 24 },
  { week: 'Mar W4', created: 287, edited: 754, archived: 31 },
  { week: 'Apr W1', created: 341, edited: 1023, archived: 18 },
  { week: 'Apr W2', created: 398, edited: 1156, archived: 42 },
  { week: 'Apr W3', created: 356, edited: 987, archived: 29 },
  { week: 'Apr W4', created: 421, edited: 1234, archived: 37 },
  { week: 'May W1', created: 445, edited: 1312, archived: 22 },
  { week: 'May W2', created: 389, edited: 1089, archived: 45 },
];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-elevated shadow-modal px-3 py-2 text-xs">
      <p className="text-muted-foreground mb-1 font-500">{label}</p>
      {payload.map((p: any) => (
        <p key={`tt-${p.dataKey}`} className="font-600" style={{ color: p.fill }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export default function DocVelocityChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="created" name="Created" fill="var(--primary)" radius={[2, 2, 0, 0]} maxBarSize={16} />
        <Bar dataKey="edited" name="Edited" fill="var(--accent)" radius={[2, 2, 0, 0]} maxBarSize={16} fillOpacity={0.7} />
        <Bar dataKey="archived" name="Archived" fill="var(--muted-foreground)" radius={[2, 2, 0, 0]} maxBarSize={16} fillOpacity={0.5} />
      </BarChart>
    </ResponsiveContainer>
  );
}
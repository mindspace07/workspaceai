'use client';
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,  } from 'recharts';

const data = [
  { day: 'Apr 16', dau: 412, wau: 890 },
  { day: 'Apr 18', dau: 398, wau: 920 },
  { day: 'Apr 20', dau: 445, wau: 967 },
  { day: 'Apr 22', dau: 389, wau: 934 },
  { day: 'Apr 24', dau: 467, wau: 1012 },
  { day: 'Apr 26', dau: 512, wau: 1089 },
  { day: 'Apr 28', dau: 478, wau: 1045 },
  { day: 'Apr 30', dau: 534, wau: 1123 },
  { day: 'May 2', dau: 521, wau: 1098 },
  { day: 'May 4', dau: 489, wau: 1067 },
  { day: 'May 6', dau: 556, wau: 1145 },
  { day: 'May 8', dau: 578, wau: 1189 },
  { day: 'May 10', dau: 543, wau: 1162 },
  { day: 'May 12', dau: 521, wau: 1134 },
  { day: 'May 14', dau: 589, wau: 1212 },
  { day: 'May 15', dau: 601, wau: 1247 },
];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-elevated shadow-modal px-3 py-2 text-xs">
      <p className="text-muted-foreground mb-1 font-500">{label}</p>
      {payload.map((p: any) => (
        <p key={`tt-${p.dataKey}`} className="font-600" style={{ color: p.stroke }}>
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export default function ActiveUsersChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="day"
          tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          interval={3}
        />
        <YAxis
          tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line type="monotone" dataKey="dau" name="DAU" stroke="var(--accent)" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="wau" name="WAU" stroke="var(--primary)" strokeWidth={2} dot={false} strokeDasharray="4 2" />
      </LineChart>
    </ResponsiveContainer>
  );
}

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface MatchGaugeProps {
  percentage: number;
}

export const MatchGauge: React.FC<MatchGaugeProps> = ({ percentage }) => {
  const data = [
    { value: percentage },
    { value: 100 - percentage }
  ];
  
  const COLORS = ['#3b82f6', '#e2e8f0'];

  return (
    <div className="relative w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-4">
        <span className="text-4xl font-bold text-slate-800">{percentage}%</span>
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Skill Match</span>
      </div>
    </div>
  );
};

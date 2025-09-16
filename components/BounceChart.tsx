
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { BounceEmail, BounceType } from '../types';

interface BounceChartProps {
  data: BounceEmail[];
}

const BounceChart: React.FC<BounceChartProps> = ({ data }) => {
  const bounceCounts = data.reduce((acc, bounce) => {
    acc[bounce.type] = (acc[bounce.type] || 0) + 1;
    return acc;
  }, {} as Record<BounceType, number>);

  const chartData = Object.entries(bounceCounts).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS: Record<string, string> = {
    [BounceType.Hard]: '#ef4444', // red-500
    [BounceType.Soft]: '#f97316', // orange-500
    [BounceType.SpamComplaint]: '#eab308', // yellow-500
    [BounceType.Autoresponder]: '#22c55e', // green-500
    [BounceType.Unknown]: '#64748b', // slate-500
  };
  
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg h-96 flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-4">Distribución de Rebotes</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b', // slate-800
              borderColor: '#334155', // slate-700
              color: '#cbd5e1' // slate-300
            }}
          />
          <Legend
             formatter={(value) => <span className="text-slate-300">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BounceChart;

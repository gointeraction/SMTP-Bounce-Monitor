
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BounceEmail } from '../types';

interface ProviderChartProps {
  data: BounceEmail[];
}

const ProviderChart: React.FC<ProviderChartProps> = ({ data }) => {
  const providerCounts = useMemo(() => {
    const counts = data.reduce((acc, bounce) => {
      const provider = bounce.provider || 'unknown';
      acc[provider] = (acc[provider] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); // Sort for better visualization
  }, [data]);

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg h-96 flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-4">Rebotes por Proveedor</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={providerCounts}
          layout="vertical"
          margin={{
            top: 5, right: 30, left: 20, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis type="number" stroke="#94a3b8" />
          <YAxis 
            dataKey="name" 
            type="category" 
            stroke="#94a3b8"
            width={150} 
            tick={{ fontSize: 12 }}
            />
          <Tooltip
            cursor={{ fill: 'rgba(14, 116, 144, 0.2)' }}
            contentStyle={{
              backgroundColor: '#1e293b',
              borderColor: '#334155',
              color: '#cbd5e1'
            }}
          />
          <Legend formatter={(value) => <span className="text-slate-300">{value}</span>}/>
          <Bar dataKey="value" name="Nº de Rebotes" fill="#0ea5e9" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProviderChart;
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartResponse } from './types';
  import { getColor } from './utils';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function PieChartComponent({ data, metadata }: ChartResponse) {
  const { xaxis, yaxis } = metadata;

  return (
    <ResponsiveContainer width='100%' height='300'>
      <PieChart margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <Pie data={data} dataKey={yaxis?.[0]?.key} nameKey={xaxis?.[0]?.key} cx='50%' cy='50%' outerRadius={80} label>
          {data.map((entry, index) => (
            <Cell fill={getColor(index,COLORS)} key={index}/>
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

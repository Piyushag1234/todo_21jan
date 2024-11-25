import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartResponse } from './types';
import { getColor } from './utils';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function AreaChartComponent({ data, metadata }: ChartResponse) {
  const { xaxis, yaxis } = metadata;
  return (
    <ResponsiveContainer width='100%' height='300'>
      <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray='3 3' />
        <XAxis dataKey={xaxis?.[0]?.key} />
        <YAxis />
        <Tooltip />
        <Legend />
        {yaxis.map((obj, index) => (
          <Area
          key={index}
            type='monotone'
            dataKey={obj.key}
            stackId='1'
            stroke={getColor(index,COLORS)}
            fill={getColor(index,COLORS)}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

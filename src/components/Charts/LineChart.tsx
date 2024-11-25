import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { ChartResponse } from './types';

const defaultMargin = {
  top: 5,
  right: 30,
  left: 20,
  bottom: 5,
}


export function LineChartComponent({ data, metadata }: ChartResponse) {
  const { xaxis, yaxis } = metadata;
  return (
    <LineChart
      width={500}
      height={300}
      data={data}
      margin={defaultMargin}
    >
      <CartesianGrid strokeDasharray='3 3' />
      <XAxis dataKey={xaxis?.[0]?.key} />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type='monotone' dataKey={yaxis?.[0]?.key} stroke='#8884d8' activeDot={{ r: 8 }} />
    </LineChart>
  );
}
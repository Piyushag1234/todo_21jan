import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChartProps } from './types';
import { DEFAULT_ANGLE, DEFAULT_BAR_SIZE, DEFAULT_FONT, DEFAULT_HEIGHT, DEFAULT_MARGIN, DEFAULT_OFFSET, DEFAULT_X_AXIS_POSITION, DEFAULT_Y_AXIS_POSITION, NEGATIVE_BAR_CHART_COLOR, POSITIVE_BAR_CHART_COLOR } from './constants';

export function BarChartComponent({ chartResponse, XtickFormatter, YtickFormatter, showYLabel }: BarChartProps) {
  const { data, metadata } = chartResponse;
  const { xaxis, yaxis, fontsize = DEFAULT_FONT, height } = metadata;

  const defaultTickFormatter = (value: any) => value;

  return (
    <ResponsiveContainer width='100%' height={height ?? DEFAULT_HEIGHT}>
      <BarChart data={data} margin={DEFAULT_MARGIN}>
        <XAxis
          dataKey={xaxis[0]?.key}
          fontSize={fontsize}
          label={{ value: xaxis?.[0]?.label, position: DEFAULT_X_AXIS_POSITION, offset: DEFAULT_OFFSET }}
          tickFormatter={XtickFormatter ?? defaultTickFormatter}
        />
        <YAxis
          label={showYLabel ? { value: yaxis?.[0]?.label, angle: DEFAULT_ANGLE, position: DEFAULT_Y_AXIS_POSITION } : {}}
          fontSize={fontsize}
          domain={['auto', 'auto']}
          tickFormatter={YtickFormatter ?? defaultTickFormatter}
        />
        <Tooltip />
        {yaxis.map((obj) => (
          <Bar key={obj.key} dataKey={obj.key} stackId={xaxis?.[0]?.key} radius={[10, 10, 0, 0]} barSize={DEFAULT_BAR_SIZE}>
            {data?.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  Number(entry[obj.key]) < 0 ? NEGATIVE_BAR_CHART_COLOR : POSITIVE_BAR_CHART_COLOR
                }
              />
            ))}
          </Bar>
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

'use client'
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, createHorizontalChart } from 'recharts';

type ChartData = {
  period: string;
  completedLessons: number;
};

interface chartPropsType {
  data: ChartData[];
}

const Typed = createHorizontalChart< ChartData, string>()({ XAxis, YAxis, Tooltip, Line });


export default function Chart({data}:chartPropsType) {
  return (
    <Typed.LineChart
      style={{ width: '100%', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <Typed.XAxis dataKey="period" />
      <Typed.YAxis width="auto" />
      <Tooltip   />
      <Legend />
      <Typed.Line dataKey="completedLessons" name='lesson completed' />
    </Typed.LineChart>
  );
}
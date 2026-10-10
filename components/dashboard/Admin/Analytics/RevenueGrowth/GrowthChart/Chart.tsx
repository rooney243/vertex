'use client'

import { getRevenue } from '@/actions/admin/Analytics/getRevenue';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  createHorizontalChart,
} from 'recharts';

const Typed = createHorizontalChart()({
  XAxis,
  YAxis,
  Tooltip,
  Line,
});

export default function Chart() {
  const getPeriod = useSearchParams().get('revenue') || 'year';

  const [data, setData] = useState<
 {        period: string
          revenue: number
        }[]  >([]);

  useEffect(() => {
    const fetchData = async () => {
      const analytics = await getRevenue(getPeriod);



      setData(analytics);
    };

    fetchData();
  }, [getPeriod]);

  return (
    <Typed.LineChart
      style={{
        width: '100%',
        height: '100%',
        maxHeight: '70vh',
        aspectRatio: 1.618,
      }}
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

      <Typed.YAxis />

      <Tooltip />

      <Typed.Line dataKey="revenue" />
    </Typed.LineChart>
  );
}
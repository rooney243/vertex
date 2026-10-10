'use client'

import { getUsers } from '@/actions/admin/Analytics/getUsers';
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
  const getPeriod = useSearchParams().get('user') || 'year';

  const [data, setData] = useState<
    Array<{
      period: string;
      users: number;
    }>
  >([]);

  useEffect(() => {
    const fetchData = async () => {
      const analytics = await getUsers(getPeriod);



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

      <Typed.Line dataKey="users" />
    </Typed.LineChart>
  );
}
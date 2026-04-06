'use client';

import { Card } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan', performance: 72, attendance: 85, engagement: 68 },
  { month: 'Feb', performance: 75, attendance: 87, engagement: 71 },
  { month: 'Mar', performance: 73, attendance: 86, engagement: 69 },
  { month: 'Apr', performance: 78, attendance: 88, engagement: 74 },
  { month: 'May', performance: 81, attendance: 89, engagement: 78 },
  { month: 'Jun', performance: 83, attendance: 90, engagement: 80 },
];

export function PerformanceChart() {
  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Student Performance Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#f1f5f9' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="performance"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 4 }}
            name="Academic Performance"
          />
          <Line
            type="monotone"
            dataKey="attendance"
            stroke="#06b6d4"
            strokeWidth={2}
            dot={{ fill: '#06b6d4', r: 4 }}
            name="Attendance Rate"
          />
          <Line
            type="monotone"
            dataKey="engagement"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={{ fill: '#8b5cf6', r: 4 }}
            name="Class Engagement"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

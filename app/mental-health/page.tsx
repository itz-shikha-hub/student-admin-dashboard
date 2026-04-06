'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const healthData = [
  { month: 'Jan', score: 72, alerts: 3 },
  { month: 'Feb', score: 75, alerts: 2 },
  { month: 'Mar', score: 73, alerts: 4 },
  { month: 'Apr', score: 78, alerts: 2 },
  { month: 'May', score: 81, alerts: 1 },
  { month: 'Jun', score: 83, alerts: 1 },
];

const alertStudents = [
  { id: 1, name: 'Priya Sharma', rollNo: 'CSE-002', score: 45, status: 'Critical', counselor: 'Dr. Smith' },
  { id: 2, name: 'Rajesh Kumar', rollNo: 'ECE-001', score: 52, status: 'High', counselor: 'Dr. Johnson' },
  { id: 3, name: 'Vikram Desai', rollNo: 'CSE-004', score: 58, status: 'Medium', counselor: 'Dr. Williams' },
];

export default function MentalHealthPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Amity University Mental Health Prediction</h1>
          <p className="text-sm text-muted-foreground mt-1">Monitor Amity student mental health indicators and intervention needs.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">Average Score</p>
            <p className="text-3xl font-bold text-foreground mt-2">73.5/100</p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">Students at Risk</p>
            <p className="text-3xl font-bold text-destructive mt-2">12</p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">Active Interventions</p>
            <p className="text-3xl font-bold text-accent mt-2">8</p>
          </Card>
        </div>

        {/* Trend Chart */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Mental Health Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={healthData}>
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
                dataKey="score"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={{ fill: '#06b6d4', r: 4 }}
                name="Average Health Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Alert Chart */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Mental Health Alerts Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={healthData}>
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
              <Bar dataKey="alerts" fill="#ef4444" name="Alerts" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Alert Table */}
        <Card className="bg-card border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Critical Alerts</h3>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-background/50">
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Student Name</TableHead>
                  <TableHead className="text-muted-foreground">Roll No</TableHead>
                  <TableHead className="text-muted-foreground text-right">Score</TableHead>
                  <TableHead className="text-muted-foreground">Status</TableHead>
                  <TableHead className="text-muted-foreground">Assigned Counselor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alertStudents.map((student) => (
                  <TableRow key={student.id} className="border-border hover:bg-background/30 transition-colors">
                    <TableCell className="font-medium text-foreground">{student.name}</TableCell>
                    <TableCell className="text-muted-foreground">{student.rollNo}</TableCell>
                    <TableCell className="text-right">
                      <span className="text-destructive font-medium">{student.score}/100</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={
                        student.status === 'Critical'
                          ? 'bg-red-500/10 text-red-500'
                          : student.status === 'High'
                          ? 'bg-amber-500/10 text-amber-500'
                          : 'bg-yellow-500/10 text-yellow-500'
                      }>
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{student.counselor}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}

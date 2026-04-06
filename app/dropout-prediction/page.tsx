'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { AlertCircle, TrendingDown } from 'lucide-react';

const dropoutTrend = [
  { month: 'Jan', prediction: 15 },
  { month: 'Feb', prediction: 14 },
  { month: 'Mar', prediction: 18 },
  { month: 'Apr', prediction: 16 },
  { month: 'May', prediction: 13 },
  { month: 'Jun', prediction: 12 },
];

const riskFactors = [
  { factor: 'Attendance', value: 72 },
  { factor: 'Performance', value: 65 },
  { factor: 'Engagement', value: 58 },
  { factor: 'Finance', value: 42 },
  { factor: 'Mental Health', value: 55 },
];

const riskStudents = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    rollNo: 'ECE-001',
    riskScore: 82,
    riskLevel: 'high',
    mainFactor: 'Low Attendance',
    intervention: 'Academic Advisor Meeting',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    rollNo: 'CSE-002',
    riskScore: 68,
    riskLevel: 'medium',
    mainFactor: 'Low Performance',
    intervention: 'Tutoring Program',
  },
  {
    id: 3,
    name: 'Vikram Desai',
    rollNo: 'CSE-004',
    riskScore: 55,
    riskLevel: 'medium',
    mainFactor: 'Financial Issues',
    intervention: 'Scholarship Review',
  },
  {
    id: 4,
    name: 'Neha Singh',
    rollNo: 'ECE-002',
    riskScore: 72,
    riskLevel: 'high',
    mainFactor: 'Multiple Factors',
    intervention: 'Comprehensive Support',
  },
];

export default function DropoutPredictionPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Amity University Dropout Prediction</h1>
          <p className="text-sm text-muted-foreground mt-1">Identify at-risk Amity students and implement intervention strategies.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">Predicted Dropouts</p>
            <p className="text-3xl font-bold text-destructive mt-2">12</p>
            <p className="text-xs text-muted-foreground mt-2">This semester</p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">High Risk</p>
            <p className="text-3xl font-bold text-amber-500 mt-2">18</p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">Under Intervention</p>
            <p className="text-3xl font-bold text-cyan-500 mt-2">23</p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">Recovery Rate</p>
            <p className="text-3xl font-bold text-green-500 mt-2">67%</p>
          </Card>
        </div>

        {/* Trend Chart */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Predicted Dropout Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dropoutTrend}>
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
              <Bar dataKey="prediction" fill="#ef4444" name="Predicted Dropouts" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Risk Factors Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">Key Risk Factors</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={riskFactors}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="factor" stroke="#94a3b8" />
                <PolarRadiusAxis stroke="#94a3b8" />
                <Radar
                  name="Risk Score"
                  dataKey="value"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.3}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#f1f5f9' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-card border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              Risk Level Breakdown
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">High Risk (70-100)</span>
                  <span className="text-sm font-semibold text-destructive">18 students</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-destructive h-2 rounded-full" style={{ width: '35%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Medium Risk (40-70)</span>
                  <span className="text-sm font-semibold text-amber-500">28 students</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: '54%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Low Risk (0-40)</span>
                  <span className="text-sm font-semibold text-green-500">236 students</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* At-Risk Students Table */}
        <Card className="bg-card border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <TrendingDown className="w-5 h-5" />
              At-Risk Students
            </h3>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-background/50">
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Student Name</TableHead>
                  <TableHead className="text-muted-foreground">Roll No</TableHead>
                  <TableHead className="text-muted-foreground text-right">Risk Score</TableHead>
                  <TableHead className="text-muted-foreground">Risk Level</TableHead>
                  <TableHead className="text-muted-foreground">Main Factor</TableHead>
                  <TableHead className="text-muted-foreground">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {riskStudents.map((student) => (
                  <TableRow key={student.id} className="border-border hover:bg-background/30 transition-colors">
                    <TableCell className="font-medium text-foreground">{student.name}</TableCell>
                    <TableCell className="text-muted-foreground">{student.rollNo}</TableCell>
                    <TableCell className="text-right">
                      <span className="font-semibold text-destructive">{student.riskScore}/100</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={
                        student.riskLevel === 'high'
                          ? 'bg-red-500/10 text-red-500'
                          : 'bg-amber-500/10 text-amber-500'
                      }>
                        {student.riskLevel.charAt(0).toUpperCase() + student.riskLevel.slice(1)} Risk
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{student.mainFactor}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" className="border-border hover:bg-card">
                        {student.intervention}
                      </Button>
                    </TableCell>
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

'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Download, FileText, TrendingUp } from 'lucide-react';

const reports = [
  {
    id: 1,
    name: 'Semester Performance Report',
    type: 'Academic',
    generatedDate: '2024-03-10',
    format: 'PDF',
    status: 'Ready',
  },
  {
    id: 2,
    name: 'Mental Health Assessment',
    type: 'Health',
    generatedDate: '2024-03-05',
    format: 'PDF',
    status: 'Ready',
  },
  {
    id: 3,
    name: 'Dropout Risk Analysis',
    type: 'Predictive',
    generatedDate: '2024-03-08',
    format: 'PDF',
    status: 'Ready',
  },
  {
    id: 4,
    name: 'Attendance Summary',
    type: 'Administrative',
    generatedDate: '2024-03-09',
    format: 'Excel',
    status: 'Ready',
  },
  {
    id: 5,
    name: 'Course Performance Metrics',
    type: 'Academic',
    generatedDate: '2024-03-07',
    format: 'PDF',
    status: 'Ready',
  },
];

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Amity University Reports</h1>
            <p className="text-sm text-muted-foreground mt-1">Generate and view comprehensive Amity analytics reports.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <TrendingUp className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Quick Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="bg-card border-border p-6 hover:border-accent transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-semibold text-foreground">Performance Report</h3>
            <p className="text-sm text-muted-foreground mt-2">Academic performance analysis by course and year.</p>
            <Button variant="ghost" size="sm" className="mt-4 text-accent hover:bg-accent/10">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </Card>

          <Card className="bg-card border-border p-6 hover:border-accent transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-semibold text-foreground">Health Report</h3>
            <p className="text-sm text-muted-foreground mt-2">Mental health indicators and intervention tracking.</p>
            <Button variant="ghost" size="sm" className="mt-4 text-accent hover:bg-accent/10">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </Card>

          <Card className="bg-card border-border p-6 hover:border-accent transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-semibold text-foreground">Risk Report</h3>
            <p className="text-sm text-muted-foreground mt-2">Dropout prediction and intervention effectiveness.</p>
            <Button variant="ghost" size="sm" className="mt-4 text-accent hover:bg-accent/10">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </Card>
        </div>

        {/* Reports List */}
        <Card className="bg-card border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Generated Reports</h3>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-background/50">
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Report Name</TableHead>
                  <TableHead className="text-muted-foreground">Type</TableHead>
                  <TableHead className="text-muted-foreground">Generated Date</TableHead>
                  <TableHead className="text-muted-foreground">Format</TableHead>
                  <TableHead className="text-muted-foreground">Status</TableHead>
                  <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <TableRow key={report.id} className="border-border hover:bg-background/30 transition-colors">
                    <TableCell className="font-medium text-foreground">{report.name}</TableCell>
                    <TableCell className="text-muted-foreground">{report.type}</TableCell>
                    <TableCell className="text-muted-foreground">{report.generatedDate}</TableCell>
                    <TableCell className="text-muted-foreground">{report.format}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-green-500/10 text-green-500">
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="text-accent hover:bg-accent/10">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Report Generation Options */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Custom Report Builder</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground font-medium">Report Type</label>
              <select className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>Performance</option>
                <option>Health</option>
                <option>Risk</option>
                <option>Attendance</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground font-medium">Course</label>
              <select className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>All Courses</option>
                <option>BTech CSE</option>
                <option>BE ECE</option>
                <option>MTech AI</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground font-medium">Year</label>
              <select className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>All Years</option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button className="w-full bg-primary hover:bg-primary/90">
                Generate
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}

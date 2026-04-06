'use client';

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
import { MoreHorizontal } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  rollNo: string;
  course: string;
  attendance: number;
  mentalHealth: number;
  dropoutRisk: 'low' | 'medium' | 'high';
}

const students: Student[] = [
  {
    id: '1',
    name: 'Aarav Patel',
    rollNo: 'CSE-001',
    course: 'BTech CSE',
    attendance: 92,
    mentalHealth: 85,
    dropoutRisk: 'low',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    rollNo: 'CSE-002',
    course: 'BTech CSE',
    attendance: 78,
    mentalHealth: 68,
    dropoutRisk: 'medium',
  },
  {
    id: '3',
    name: 'Rajesh Kumar',
    rollNo: 'ECE-001',
    course: 'BE ECE',
    attendance: 65,
    mentalHealth: 55,
    dropoutRisk: 'high',
  },
  {
    id: '4',
    name: 'Zara Khan',
    rollNo: 'CSE-003',
    course: 'BTech CSE',
    attendance: 88,
    mentalHealth: 82,
    dropoutRisk: 'low',
  },
  {
    id: '5',
    name: 'Ananya Singh',
    rollNo: 'MTech-001',
    course: 'MTech AI',
    attendance: 95,
    mentalHealth: 90,
    dropoutRisk: 'low',
  },
  {
    id: '6',
    name: 'Vikram Desai',
    rollNo: 'CSE-004',
    course: 'BTech CSE',
    attendance: 71,
    mentalHealth: 62,
    dropoutRisk: 'medium',
  },
];

const getRiskColor = (risk: 'low' | 'medium' | 'high') => {
  switch (risk) {
    case 'low':
      return 'bg-green-500/10 text-green-500 hover:bg-green-500/20';
    case 'medium':
      return 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20';
    case 'high':
      return 'bg-red-500/10 text-red-500 hover:bg-red-500/20';
  }
};

const getHealthColor = (score: number) => {
  if (score >= 80) return 'text-green-500';
  if (score >= 60) return 'text-amber-500';
  return 'text-red-500';
};

export function StudentTable() {
  return (
    <Card className="bg-card border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Student Overview</h3>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-background/50">
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">Name</TableHead>
              <TableHead className="text-muted-foreground">Roll No</TableHead>
              <TableHead className="text-muted-foreground">Course</TableHead>
              <TableHead className="text-muted-foreground text-right">Attendance</TableHead>
              <TableHead className="text-muted-foreground text-right">Mental Health</TableHead>
              <TableHead className="text-muted-foreground">Dropout Risk</TableHead>
              <TableHead className="text-muted-foreground text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id} className="border-border hover:bg-background/30 transition-colors">
                <TableCell className="font-medium text-foreground">{student.name}</TableCell>
                <TableCell className="text-muted-foreground">{student.rollNo}</TableCell>
                <TableCell className="text-muted-foreground">{student.course}</TableCell>
                <TableCell className="text-right">
                  <span className="text-foreground font-medium">{student.attendance}%</span>
                </TableCell>
                <TableCell className="text-right">
                  <span className={`font-medium ${getHealthColor(student.mentalHealth)}`}>
                    {student.mentalHealth}/100
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={getRiskColor(student.dropoutRisk)}
                  >
                    {student.dropoutRisk.charAt(0).toUpperCase() + student.dropoutRisk.slice(1)} Risk
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}

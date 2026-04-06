'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { StatCard } from '@/components/stat-card';
import { StudentTable } from '@/components/student-table';
import { PerformanceChart } from '@/components/performance-chart';
import { RiskDistributionChart } from '@/components/risk-distribution-chart';
import { FilterBar } from '@/components/filter-bar';

export default function Home() {
  // Sample data for stats
  const stats = [
    { label: 'Total Students', value: '1,234', change: '+5.2%', icon: '👥' },
    { label: 'Dropout Risk', value: '48', change: '+2.1%', icon: '⚠️' },
    { label: 'Mental Health Alerts', value: '12', change: '-3.4%', icon: '🧠' },
    { label: 'Active Students', value: '1,186', change: '+1.8%', icon: '✓' },
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Welcome back! Here's your student overview.</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <StatCard key={idx} {...stat} />
          ))}
        </div>

        {/* Filter Bar */}
        <FilterBar />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformanceChart />
          <RiskDistributionChart />
        </div>

        {/* Student Table */}
        <div>
          <StudentTable />
        </div>
      </div>
    </DashboardLayout>
  );
}

'use client';

import { Card } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  icon: string;
}

export function StatCard({ label, value, change, icon }: StatCardProps) {
  const isPositive = change.startsWith('+');

  return (
    <Card className="bg-card border-border p-6 hover:border-accent transition-colors duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium">{label}</p>
          <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
          <div className="flex items-center gap-1 mt-3">
            {isPositive ? (
              <ArrowUpRight className="w-4 h-4 text-green-500" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-red-500" />
            )}
            <span className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
              {change}
            </span>
            <span className="text-xs text-muted-foreground">from last month</span>
          </div>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </Card>
  );
}

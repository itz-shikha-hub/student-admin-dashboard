'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { StudentTable } from '@/components/student-table';
import { FilterBar } from '@/components/filter-bar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function StudentsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Amity University Students</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage all enrolled students and their academic progress at Amity University.</p>
          </div>
          <Link href="/add-student">
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </Link>
        </div>

        <FilterBar />
        <StudentTable />
      </div>
    </DashboardLayout>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Plus,
  TrendingDown,
  Brain,
  FileText,
  Settings,
  Logo,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarNavProps {
  onClose?: () => void;
}

const menuItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Students', href: '/students', icon: Users },
  { label: 'Add Student', href: '/add-student', icon: Plus },
  { label: 'Mental Health Prediction', href: '/mental-health', icon: Brain },
  { label: 'Dropout Prediction', href: '/dropout-prediction', icon: TrendingDown },
  { label: 'Reports', href: '/reports', icon: FileText },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function SidebarNav({ onClose }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <div className="h-full bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <img src="/amity-logo.png" alt="Amity University" className="w-10 h-10 object-contain" />
          <div>
            <h1 className="text-lg font-bold text-sidebar-foreground">Amity University</h1>
            <p className="text-xs text-muted-foreground">Student Dashboard</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="px-4 py-3 rounded-lg bg-sidebar-accent/20 text-sidebar-foreground text-sm">
          <p className="font-medium">Need help?</p>
          <p className="text-xs text-muted-foreground mt-1">Contact support@amity.edu</p>
        </div>
      </div>
    </div>
  );
}

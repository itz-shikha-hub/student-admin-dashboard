'use client';

import { Search, Bell, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface TopNavProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function TopNav({ sidebarOpen, onToggleSidebar }: TopNavProps) {
  return (
    <div className="h-16 flex items-center justify-between px-6 lg:px-8 gap-4">
      {/* Left Section */}
      <div className="flex items-center gap-4 flex-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          className="text-foreground hover:bg-card"
        >
          <Menu className="w-5 h-5" />
        </Button>

        <div className="hidden md:flex items-center flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search students, courses..."
              className="pl-10 bg-background border-border focus-visible:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notification */}
        <Button
          variant="ghost"
          size="icon"
          className="relative text-foreground hover:bg-card"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </Button>

        {/* Profile */}
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-card"
        >
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
              AD
            </AvatarFallback>
          </Avatar>
        </Button>
      </div>
    </div>
  );
}

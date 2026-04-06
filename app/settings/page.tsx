'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Bell, Lock, User, Palette, Globe } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    alerts: true,
    reports: true,
    weeklyDigest: true,
    systemUpdates: false,
  });

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Amity University Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your Amity account and preferences.</p>
        </div>

        <Tabs defaultValue="account" className="w-full">
          <TabsList className="bg-card border-b border-border rounded-none w-full justify-start">
            <TabsTrigger value="account" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
              <User className="w-4 h-4 mr-2" />
              Account
            </TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
              <Lock className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger value="appearance" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
              <Palette className="w-4 h-4 mr-2" />
              Appearance
            </TabsTrigger>
          </TabsList>

          {/* Account Settings */}
          <TabsContent value="account" className="space-y-6 mt-6">
            <Card className="bg-card border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Profile Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
                    AD
                  </div>
                  <Button variant="outline" className="border-border hover:bg-card">
                    Change Avatar
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-foreground">First Name</Label>
                    <Input
                      id="firstName"
                      defaultValue="Admin"
                      className="bg-background border-border focus-visible:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-foreground">Last Name</Label>
                    <Input
                      id="lastName"
                      defaultValue="Dashboard"
                      className="bg-background border-border focus-visible:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="admin@uniadmin.edu"
                    className="bg-background border-border focus-visible:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department" className="text-foreground">Department</Label>
                  <Input
                    id="department"
                    defaultValue="Student Affairs"
                    className="bg-background border-border focus-visible:ring-primary"
                  />
                </div>

                <Button className="bg-primary hover:bg-primary/90">
                  Save Changes
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6 mt-6">
            <Card className="bg-card border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Notification Preferences</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Student Alerts</p>
                    <p className="text-sm text-muted-foreground mt-1">Notifications for critical student issues</p>
                  </div>
                  <Switch
                    checked={notifications.alerts}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, alerts: checked })
                    }
                  />
                </div>

                <div className="border-t border-border pt-6 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Weekly Reports</p>
                    <p className="text-sm text-muted-foreground mt-1">Receive weekly analytics reports</p>
                  </div>
                  <Switch
                    checked={notifications.reports}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, reports: checked })
                    }
                  />
                </div>

                <div className="border-t border-border pt-6 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Weekly Digest</p>
                    <p className="text-sm text-muted-foreground mt-1">Summary of important updates</p>
                  </div>
                  <Switch
                    checked={notifications.weeklyDigest}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, weeklyDigest: checked })
                    }
                  />
                </div>

                <div className="border-t border-border pt-6 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">System Updates</p>
                    <p className="text-sm text-muted-foreground mt-1">Maintenance and system notifications</p>
                  </div>
                  <Switch
                    checked={notifications.systemUpdates}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, systemUpdates: checked })
                    }
                  />
                </div>

                <Button className="bg-primary hover:bg-primary/90">
                  Save Preferences
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-6 mt-6">
            <Card className="bg-card border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Password & Security</h3>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="currentPassword" className="text-foreground">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    className="mt-2 bg-background border-border focus-visible:ring-primary"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <Label htmlFor="newPassword" className="text-foreground">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    className="mt-2 bg-background border-border focus-visible:ring-primary"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="text-foreground">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    className="mt-2 bg-background border-border focus-visible:ring-primary"
                    placeholder="••••••••"
                  />
                </div>

                <Button className="bg-primary hover:bg-primary/90">
                  Update Password
                </Button>
              </div>
            </Card>

            <Card className="bg-card border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Active Sessions</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Current Session</p>
                    <p className="text-sm text-muted-foreground">Last active: just now</p>
                  </div>
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    Active
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6 mt-6">
            <Card className="bg-card border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Theme & Display</h3>
              <div className="space-y-6">
                <div>
                  <p className="font-medium text-foreground mb-3">Theme</p>
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="border-border hover:bg-card h-auto py-4 flex flex-col items-center gap-2">
                      <div className="w-8 h-8 rounded bg-muted" />
                      <span className="text-sm">Light</span>
                    </Button>
                    <Button className="bg-primary hover:bg-primary/90 h-auto py-4 flex flex-col items-center gap-2">
                      <div className="w-8 h-8 rounded bg-primary-foreground/20" />
                      <span className="text-sm">Dark (Current)</span>
                    </Button>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="font-medium text-foreground mb-3">Language</p>
                  <select className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="font-medium text-foreground mb-3">Date Format</p>
                  <select className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>

                <Button className="bg-primary hover:bg-primary/90">
                  Save Preferences
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

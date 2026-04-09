"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const SettingsView = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 p-4 lg:p-6 min-w-0 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Manage your store preferences and configurations.</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="tax">Tax & Shipping</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general">
          <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
            <CardHeader>
              <CardTitle>Store Details</CardTitle>
              <CardDescription>Update your store name, description, and contact email.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="storeName">Store Name</Label>
                <Input id="storeName" defaultValue="Tech Corner US" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeEmail">Contact Email</Label>
                <Input id="storeEmail" type="email" defaultValue="admin@techcorner.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeDescription">Store Description</Label>
                <Textarea id="storeDescription" defaultValue="Premium tech products, gaming PCs, and Apple ecosystem devices." />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => toast.success("Settings saved successfully")} className="bg-blue-600 hover:bg-blue-700 text-white">Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what alerts you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between space-x-2">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="order-alerts">New Order Alerts</Label>
                  <span className="text-sm text-muted-foreground">Receive an email when a new order is placed.</span>
                </div>
                <Switch id="order-alerts" defaultChecked />
              </div>
              <div className="flex items-center justify-between space-x-2">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="stock-alerts">Low Stock Alerts</Label>
                  <span className="text-sm text-muted-foreground">Get notified when product inventory falls below 5 items.</span>
                </div>
                <Switch id="stock-alerts" defaultChecked />
              </div>
              <div className="flex items-center justify-between space-x-2">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="marketing-alerts">Marketing Emails</Label>
                  <span className="text-sm text-muted-foreground">Receive tips and news from the platform.</span>
                </div>
                <Switch id="marketing-alerts" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => toast.success("Preferences updated")} className="bg-blue-600 hover:bg-blue-700 text-white">Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="tax">
          <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
            <CardHeader>
              <CardTitle>Tax & Shipping Zones</CardTitle>
              <CardDescription>Configure your regional tax rates and shipping rules.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
                <Input id="taxRate" type="number" defaultValue="8.5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="freeShipping">Free Shipping Threshold ($)</Label>
                <Input id="freeShipping" type="number" defaultValue="500" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => toast.success("Tax settings saved")} className="bg-blue-600 hover:bg-blue-700 text-white">Save Configuration</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

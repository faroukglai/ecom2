"use client";

import { shippingData } from "../data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { IconTruckDelivery, IconMapPin, IconPackage } from "@tabler/icons-react";

export const ShippingView = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 p-4 lg:p-6 min-w-0">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Shipping & Logistics</h2>
        <p className="text-muted-foreground">Monitor carrier performance and delivery times.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
              <IconTruckDelivery className="size-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Shipments</p>
              <h3 className="text-2xl font-bold">1,248</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
              <IconPackage className="size-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Delivered Today</p>
              <h3 className="text-2xl font-bold">342</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400">
              <IconMapPin className="size-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg. Delivery Time</p>
              <h3 className="text-2xl font-bold">2.4 Days</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
        <CardHeader>
          <CardTitle>Carrier Distribution</CardTitle>
          <CardDescription>Volume and performance by shipping provider.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {shippingData.map((carrier) => (
              <div key={carrier.carrier} className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{carrier.carrier}</span>
                  <span className="text-sm text-muted-foreground">Avg: {carrier.avgTime}</span>
                </div>
                <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-blue-600 dark:bg-blue-500 h-full rounded-full" 
                    style={{ width: `${carrier.volume}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground text-right">{carrier.volume}% of total volume</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

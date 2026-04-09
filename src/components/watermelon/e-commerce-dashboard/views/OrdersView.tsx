"use client";

import { orders } from "../data/mockData";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  IconFilter, 
  IconLoader, 
  IconTruck, 
  IconFlag, 
  IconAlertCircle, 
  IconBuildingFactory, 
  IconMapPin, 
  IconUser, 
  IconStack2, 
  IconInfoCircle,
  IconRefresh
} from "@tabler/icons-react";

export const OrdersView = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 p-4 lg:p-6 min-w-0 max-w-5xl mx-auto">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <IconStack2 className="size-4" />
          <span>Dashboard</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">Orders</h2>
      </div>

      <div className="border-b border-neutral-200 dark:border-neutral-800">
        <Tabs defaultValue="in-progress" className="w-full">
          <TabsList className="h-auto p-0 bg-transparent gap-6 justify-start w-full overflow-x-auto rounded-none border-b-0">
            <TabsTrigger 
              value="in-progress" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none px-0 pb-3 pt-2 gap-2 text-neutral-600 data-[state=active]:text-neutral-900 dark:text-neutral-400 dark:data-[state=active]:text-neutral-50"
            >
              <IconLoader className="size-4 text-blue-500" />
              <span className="font-semibold">In progress</span>
              <Badge variant="secondary" className="bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-normal rounded-full px-2 py-0.5">4</Badge>
            </TabsTrigger>
            <TabsTrigger 
              value="shipping-now" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none px-0 pb-3 pt-2 gap-2 text-neutral-600 data-[state=active]:text-neutral-900 dark:text-neutral-400 dark:data-[state=active]:text-neutral-50"
            >
              <IconTruck className="size-4 text-neutral-400" />
              <span className="font-semibold">Shipping now</span>
              <Badge variant="secondary" className="bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-normal rounded-full px-2 py-0.5">4</Badge>
            </TabsTrigger>
            <TabsTrigger 
              value="exceptions" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none px-0 pb-3 pt-2 gap-2 text-neutral-600 data-[state=active]:text-neutral-900 dark:text-neutral-400 dark:data-[state=active]:text-neutral-50"
            >
              <IconFlag className="size-4 text-orange-400" />
              <span className="font-semibold">Exceptions</span>
              <Badge variant="secondary" className="bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-normal rounded-full px-2 py-0.5">4</Badge>
            </TabsTrigger>
            <TabsTrigger 
              value="late" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none px-0 pb-3 pt-2 gap-2 text-neutral-600 data-[state=active]:text-neutral-900 dark:text-neutral-400 dark:data-[state=active]:text-neutral-50"
            >
              <IconAlertCircle className="size-4 text-red-500" />
              <span className="font-semibold">Late</span>
              <Badge variant="secondary" className="bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-normal rounded-full px-2 py-0.5">4</Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="pt-2">
        <Button variant="outline" className="gap-2 text-neutral-600 dark:text-neutral-300 border-neutral-300 dark:border-neutral-700 rounded-md">
          <IconFilter className="size-4" />
          Add Filters
        </Button>
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {orders.map((order) => (
          <Card key={order.id} className="p-0 overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-sm rounded-xl bg-white dark:bg-neutral-950">
            <div className="p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold text-neutral-600 dark:text-neutral-400">
                  {order.id} - <span className="text-neutral-900 dark:text-neutral-50">{order.productName}</span>
                </h3>
                <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 gap-1.5 px-2.5 py-0.5 rounded-md font-medium">
                  <IconInfoCircle className="size-3.5" />
                  {order.status}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-2">
                  <IconBuildingFactory className="size-4 text-neutral-400" />
                  <span className="font-medium">{order.supplier}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconMapPin className="size-4 text-neutral-400" />
                  <span className="font-medium">{order.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconUser className="size-4 text-neutral-400" />
                  <span className="font-medium">{order.customer}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconStack2 className="size-4 text-neutral-400" />
                  <span className="font-medium">{order.category}</span>
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-neutral-50 dark:bg-neutral-900/50 border-t border-neutral-100 dark:border-neutral-800 flex items-center gap-2 text-sm">
              <IconRefresh className="size-4 text-blue-500" />
              <span className="font-medium text-neutral-900 dark:text-neutral-50">{order.subStatus}</span>
              <span className="text-neutral-500 ml-1">{order.updatedAt}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

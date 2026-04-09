"use client";

import { salesAnalytics } from "../data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export const SalesView = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 p-4 lg:p-6 min-w-0">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Sales Analytics</h2>
        <p className="text-muted-foreground">Detailed breakdown of revenue by product category.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
          <CardHeader className="pb-2">
            <CardDescription>Total Apple Sales (YTD)</CardDescription>
            <CardTitle className="text-3xl font-bold text-blue-600 dark:text-blue-400">$325,000</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
          <CardHeader className="pb-2">
            <CardDescription>Total PC Sales (YTD)</CardDescription>
            <CardTitle className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">$220,000</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
          <CardHeader className="pb-2">
            <CardDescription>Total Accessories (YTD)</CardDescription>
            <CardTitle className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">$116,000</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card className="flex-1 min-h-[400px] bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
        <CardHeader>
          <CardTitle>Revenue by Category (Monthly)</CardTitle>
          <CardDescription>Comparing sales performance of Apple products, Custom PCs, and Accessories.</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={salesAnalytics}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="opacity-100 dark:opacity-10" vertical={false} />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6b7280", fontSize: 12 }}
                tickMargin={12}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6b7280", fontSize: 12 }}
                tickMargin={12}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                contentStyle={{
                  backgroundColor: "var(--background)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, undefined]}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="apple" name="Apple Products" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pc" name="Gaming PCs" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="accessories" name="Accessories" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

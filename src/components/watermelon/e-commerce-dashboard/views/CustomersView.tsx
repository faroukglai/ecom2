"use client";

import { customers } from "../data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IconSearch, IconMail, IconPhone } from "@tabler/icons-react";

export const CustomersView = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 p-4 lg:p-6 min-w-0">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Customers</h2>
          <p className="text-muted-foreground">View and manage your customer base.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <IconSearch className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search customers..."
            className="pl-8 bg-white dark:bg-neutral-900"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {customers.map((customer) => (
          <Card key={customer.id} className="overflow-hidden hover:shadow-md transition-all duration-300 border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              <div className="relative">
                <Avatar className="size-24 border-4 border-neutral-50 dark:border-neutral-900 shadow-sm">
                  <AvatarImage src={customer.avatar} alt={customer.name} referrerPolicy="no-referrer" />
                  <AvatarFallback className="text-2xl bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {customer.status === "VIP" && (
                  <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-500 hover:bg-amber-600 text-white border-2 border-white dark:border-neutral-950">
                    VIP
                  </Badge>
                )}
              </div>
              
              <div className="space-y-1">
                <h3 className="font-bold text-lg">{customer.name}</h3>
                <p className="text-sm text-muted-foreground">{customer.email}</p>
              </div>

              <div className="w-full grid grid-cols-2 gap-4 py-4 border-y border-neutral-100 dark:border-neutral-800">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total Spent</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">${customer.spent.toLocaleString()}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Last Order</span>
                  <span className="font-medium">{customer.lastOrder}</span>
                </div>
              </div>

              <div className="flex gap-2 w-full pt-2">
                <Button variant="outline" className="flex-1 gap-2">
                  <IconMail className="size-4" /> Email
                </Button>
                <Button variant="outline" size="icon" className="shrink-0">
                  <IconPhone className="size-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

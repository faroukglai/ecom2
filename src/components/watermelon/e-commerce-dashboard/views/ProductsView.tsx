"use client";

import { useState } from "react";
import { products } from "../data/mockData";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { IconSearch, IconPlus, IconFilter } from "@tabler/icons-react";

export const ProductsView = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col gap-6 p-4 lg:p-6 min-w-0">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Products</h2>
          <p className="text-muted-foreground">Manage your tech inventory and stock levels.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <IconPlus className="mr-2 size-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" placeholder="e.g. MacBook Pro M3" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input id="price" type="number" placeholder="0.00" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stock">Stock</Label>
                  <Input id="stock" type="number" placeholder="0" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" placeholder="e.g. Laptops" />
              </div>
              <Button className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white">Save Product</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <IconSearch className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="pl-8 bg-white dark:bg-neutral-900"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <IconFilter className="size-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden flex flex-col group hover:shadow-lg transition-all duration-300 border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
            <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-900">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2">
                <Badge variant={product.status === "In Stock" ? "default" : product.status === "Low Stock" ? "secondary" : "destructive"} 
                  className={
                    product.status === "In Stock" ? "bg-green-500/90 hover:bg-green-500 text-white" : 
                    product.status === "Low Stock" ? "bg-yellow-500/90 hover:bg-yellow-500 text-white" : ""
                  }>
                  {product.status}
                </Badge>
              </div>
            </div>
            <CardHeader className="p-4 pb-2">
              <div className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">{product.category}</div>
              <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-1">
              <div className="text-2xl font-bold">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between items-center text-sm text-muted-foreground border-t border-neutral-100 dark:border-neutral-800 mt-auto">
              <span>ID: {product.id}</span>
              <span className="font-medium">{product.stock} in stock</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

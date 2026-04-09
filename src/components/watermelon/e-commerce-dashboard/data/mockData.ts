export const products = [
  {
    id: "PROD-001",
    name: "MacBook Pro 16\" M3 Max",
    price: 3499.00,
    stock: 15,
    category: "Mac",
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROD-002",
    name: "Alienware Aurora R15",
    price: 2899.00,
    stock: 8,
    category: "Gaming PCs",
    status: "Low Stock",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROD-003",
    name: "Custom RTX 4090 Build",
    price: 4200.00,
    stock: 3,
    category: "Gaming PCs",
    status: "Low Stock",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROD-004",
    name: "iPad Pro 12.9\" M2",
    price: 1099.00,
    stock: 45,
    category: "Apple",
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROD-005",
    name: "LG UltraGear 34\" OLED",
    price: 1299.00,
    stock: 12,
    category: "Monitors",
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROD-006",
    name: "Keychron Q1 Pro",
    price: 199.00,
    stock: 50,
    category: "Accessories",
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROD-007",
    name: "Razer Blade 16",
    price: 2699.00,
    stock: 0,
    category: "Laptops",
    status: "Out of Stock",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROD-008",
    name: "Apple Studio Display",
    price: 1599.00,
    stock: 22,
    category: "Monitors",
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
  }
];

export const orders = [
  { 
    id: "#80149", 
    productName: "Custom RTX 4090 Build",
    supplier: "Tech Corner Assembly",
    location: "USA",
    customer: "Alex Chen", 
    category: "Gaming PCs",
    status: "In progress", 
    subStatus: "Assembly (2/11)",
    updatedAt: "updated 4d ago",
    total: 4200.00
  },
  { 
    id: "#79998", 
    productName: "MacBook Pro 16\" M3 Max",
    supplier: "Apple Inc.",
    location: "China",
    customer: "Sarah Miller", 
    category: "Laptops",
    status: "In progress", 
    subStatus: "Quality Controls (6/10)",
    updatedAt: "updated 2d ago",
    total: 3499.00
  },
  { 
    id: "#79948", 
    productName: "Alienware Aurora R15",
    supplier: "Dell Technologies",
    location: "Taiwan",
    customer: "James Wilson", 
    category: "Gaming PCs",
    status: "In progress", 
    subStatus: "Order preparation (1/9)",
    updatedAt: "updated 1w ago",
    total: 2899.00
  }
];

export const customers = [
  { id: "CUST-001", name: "Alex Chen", email: "alex.c@example.com", spent: 8500.00, lastOrder: "2026-04-07", status: "VIP", avatar: "https://picsum.photos/seed/alex/100/100" },
  { id: "CUST-002", name: "Sarah Miller", email: "sarah.m@example.com", spent: 4200.00, lastOrder: "2026-04-06", status: "Active", avatar: "https://picsum.photos/seed/sarah/100/100" },
  { id: "CUST-003", name: "James Wilson", email: "james.w@example.com", spent: 1299.00, lastOrder: "2026-04-05", status: "Active", avatar: "https://picsum.photos/seed/james/100/100" },
  { id: "CUST-004", name: "Emily Davis", email: "emily.d@example.com", spent: 450.00, lastOrder: "2026-04-05", status: "Active", avatar: "https://picsum.photos/seed/emily/100/100" },
  { id: "CUST-005", name: "Michael Brown", email: "michael.b@example.com", spent: 12500.00, lastOrder: "2026-04-04", status: "VIP", avatar: "https://picsum.photos/seed/michael/100/100" },
];

export const salesAnalytics = [
  { month: "Jan", apple: 45000, pc: 32000, accessories: 15000 },
  { month: "Feb", apple: 52000, pc: 28000, accessories: 18000 },
  { month: "Mar", apple: 48000, pc: 35000, accessories: 16000 },
  { month: "Apr", apple: 61000, pc: 42000, accessories: 22000 },
  { month: "May", apple: 59000, pc: 38000, accessories: 20000 },
  { month: "Jun", apple: 65000, pc: 45000, accessories: 25000 },
];

export const shippingData = [
  { carrier: "FedEx", volume: 45, avgTime: "2.1 days" },
  { carrier: "UPS", volume: 35, avgTime: "2.4 days" },
  { carrier: "DHL", volume: 15, avgTime: "3.5 days" },
  { carrier: "USPS", volume: 5, avgTime: "4.2 days" },
];

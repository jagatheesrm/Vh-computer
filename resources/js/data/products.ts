export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  specs: string[];
  description: string;
  featured?: boolean;
}

export const products: Product[] = [
  // Pre-Build PC
  {
    id: "1",
    name: "VH Gaming PC - Intel i5 12400F, RTX 4060",
    price: 85999,
    originalPrice: 95999,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=400&fit=crop",
    category: "Pre-Build PC",
    brand: "VH Custom",
    specs: ["Intel Core i5 12400F", "NVIDIA RTX 4060 8GB", "16GB DDR4 RAM", "500GB NVMe SSD", "650W 80+ Bronze PSU"],
    description: "Powerful gaming PC built for 1080p high-performance gaming. Ready to play right out of the box.",
    featured: true
  },
  {
    id: "2",
    name: "VH Office PC - Intel i3 12100, 8GB RAM",
    price: 32999,
    originalPrice: 37999,
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=400&fit=crop",
    category: "Pre-Build PC",
    brand: "VH Custom",
    specs: ["Intel Core i3 12100", "Intel UHD Graphics", "8GB DDR4 RAM", "256GB SSD", "Windows 11 Home"],
    description: "Reliable office PC for everyday tasks, documentation, and light multitasking.",
    featured: true
  },
  {
    id: "3",
    name: "VH Pro Workstation - i7 13700, RTX 4070",
    price: 145999,
    originalPrice: 159999,
    image: "https://images.unsplash.com/photo-1624705013726-8cb38c227818?w=400&h=400&fit=crop",
    category: "Pre-Build PC",
    brand: "VH Custom",
    specs: ["Intel Core i7 13700", "NVIDIA RTX 4070 12GB", "32GB DDR5 RAM", "1TB NVMe SSD", "750W 80+ Gold PSU"],
    description: "Professional workstation for video editing, 3D rendering, and heavy productivity.",
    featured: true
  },
  // Used Imported Laptops
  {
    id: "4",
    name: "Dell Latitude 5520 (Imported, Grade A)",
    price: 28999,
    originalPrice: 35999,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    category: "Used Imported Laptops",
    brand: "Dell",
    specs: ["Intel Core i5 11th Gen", "8GB DDR4", "256GB SSD", "15.6\" FHD Display", "Windows 11 Pro"],
    description: "Grade A imported Dell Latitude. Perfect for business use with excellent build quality.",
    featured: true
  },
  {
    id: "5",
    name: "HP EliteBook 840 G7 (Imported, Grade A)",
    price: 32999,
    originalPrice: 42999,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
    category: "Used Imported Laptops",
    brand: "HP",
    specs: ["Intel Core i5 10th Gen", "16GB DDR4", "512GB SSD", "14\" FHD Display", "Fingerprint Reader"],
    description: "Premium business laptop with aluminum body. Great for professionals.",
    featured: true
  },
  {
    id: "6",
    name: "Lenovo ThinkPad T480 (Imported, Grade B+)",
    price: 24999,
    originalPrice: 32999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    category: "Used Imported Laptops",
    brand: "Lenovo",
    specs: ["Intel Core i5 8th Gen", "8GB DDR4", "256GB SSD", "14\" FHD Display", "Backlit Keyboard"],
    description: "Legendary ThinkPad reliability at an affordable price. Perfect for students and professionals."
  },
  // Printers
  {
    id: "7",
    name: "HP LaserJet Pro M404dn",
    price: 24999,
    originalPrice: 28999,
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=400&fit=crop",
    category: "Printers",
    brand: "HP",
    specs: ["40 PPM Print Speed", "Duplex Printing", "Network Ready", "Monthly Duty: 80,000 pages", "256MB Memory"],
    description: "High-speed mono laser printer ideal for office environments with heavy printing needs.",
    featured: true
  },
  {
    id: "8",
    name: "Canon PIXMA G3010 Ink Tank",
    price: 12999,
    originalPrice: 14999,
    image: "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=400&h=400&fit=crop",
    category: "Printers",
    brand: "Canon",
    specs: ["Print, Scan, Copy", "Wireless Printing", "High Yield Ink Bottles", "Borderless Printing", "Low Cost Per Page"],
    description: "Economical ink tank printer with wireless connectivity. Great for home and small office."
  },
  {
    id: "9",
    name: "Epson EcoTank L3250 WiFi",
    price: 14499,
    originalPrice: 16999,
    image: "https://images.unsplash.com/photo-1599398054066-846519c9d9a0?w=400&h=400&fit=crop",
    category: "Printers",
    brand: "Epson",
    specs: ["Print, Scan, Copy", "WiFi Direct", "Ultra-low Cost Printing", "Smart Panel App", "Spill-free Refilling"],
    description: "EcoTank technology for ultra-low cost printing. WiFi enabled for convenient wireless printing."
  },
  // Monitors
  {
    id: "10",
    name: "LG 24MP400 24\" IPS Monitor",
    price: 9999,
    originalPrice: 12999,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    category: "Monitors",
    brand: "LG",
    specs: ["24\" Full HD IPS", "75Hz Refresh Rate", "AMD FreeSync", "HDMI + VGA", "Wall Mountable"],
    description: "Vibrant IPS display with wide viewing angles. Perfect for office and home use.",
    featured: true
  },
  {
    id: "11",
    name: "Samsung 27\" Curved Gaming Monitor",
    price: 18999,
    originalPrice: 22999,
    image: "https://images.unsplash.com/photo-1551645120-d70bfe84c826?w=400&h=400&fit=crop",
    category: "Monitors",
    brand: "Samsung",
    specs: ["27\" FHD Curved VA", "165Hz Refresh Rate", "1ms Response Time", "AMD FreeSync Premium", "HDMI + DP"],
    description: "Immersive curved gaming monitor with fast response time and high refresh rate."
  },
  {
    id: "12",
    name: "Dell P2422H 24\" Professional Monitor",
    price: 16499,
    originalPrice: 19999,
    image: "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=400&h=400&fit=crop",
    category: "Monitors",
    brand: "Dell",
    specs: ["24\" Full HD IPS", "Height Adjustable Stand", "USB Hub", "HDMI + DP + VGA", "3 Year Warranty"],
    description: "Professional monitor with ergonomic stand and excellent color accuracy."
  },
  // PC Peripherals
  {
    id: "13",
    name: "Logitech MK270r Wireless Keyboard Mouse Combo",
    price: 1699,
    originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    category: "PC Peripherals",
    brand: "Logitech",
    specs: ["2.4GHz Wireless", "Long Battery Life", "Spill Resistant", "Full-size Keyboard", "Plug and Play"],
    description: "Reliable wireless combo for everyday computing. No drivers required.",
    featured: true
  },
  {
    id: "14",
    name: "APC 1100VA UPS Back-UPS",
    price: 6999,
    originalPrice: 7999,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop",
    category: "PC Peripherals",
    brand: "APC",
    specs: ["1100VA / 660W", "4+4 Outlets", "USB Connectivity", "Automatic Voltage Regulation", "2 Year Warranty"],
    description: "Protect your PC from power surges and outages. Essential for every computer setup."
  },
  {
    id: "15",
    name: "TP-Link Archer C6 WiFi Router",
    price: 2499,
    originalPrice: 3299,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    category: "PC Peripherals",
    brand: "TP-Link",
    specs: ["AC1200 Dual Band", "4 External Antennas", "Gigabit Ports", "MU-MIMO", "Easy App Setup"],
    description: "Fast and reliable WiFi router for home and small office networks."
  },
  {
    id: "16",
    name: "Seagate 1TB External Hard Drive",
    price: 4299,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=400&fit=crop",
    category: "PC Peripherals",
    brand: "Seagate",
    specs: ["1TB Storage", "USB 3.0", "Plug and Play", "Portable Design", "2 Year Warranty"],
    description: "Portable storage solution for backup and file transfer. Compact and reliable."
  }
];

export const categories = [
  { name: "Pre-Build PC", count: 15 },
  { name: "Used Imported Laptops", count: 25 },
  { name: "Printers", count: 20 },
  { name: "Monitors", count: 30 },
  { name: "PC Peripherals", count: 50 }
];

export const getProductById = (id: string) => products.find(p => p.id === id);

export const getProductsByCategory = (category: string) => 
  products.filter(p => p.category.toLowerCase() === category.toLowerCase());

export const getFeaturedProducts = () => products.filter(p => p.featured);

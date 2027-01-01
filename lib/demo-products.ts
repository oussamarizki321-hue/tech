export type StoreProduct = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  processor: string;
  ram: string;
  storage: string;
  graphics: string;
  display: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  available: boolean;
  featured: boolean;
  badge: string | null;
  description: string;
  image: string;
  demo: boolean;
};

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const demoProducts: StoreProduct[] = [
  { id: "demo-01", slug: "asus-vivobook-15", name: "VivoBook 15 OLED", brand: "ASUS", category: "Laptops", processor: "Intel Core i7-13620H", ram: "16 GB DDR4", storage: "1 TB NVMe SSD", graphics: "Intel Iris Xe", display: "15.6” FHD OLED", price: 8990, oldPrice: 9990, stock: 6, available: true, featured: true, badge: "PROMO", description: "A vibrant OLED display and responsive performance make this elegant everyday laptop an excellent companion for work and creativity.", image: photo("photo-1496181133206-80ce9b88a853"), demo: true },
  { id: "demo-02", slug: "lenovo-legion-5", name: "Legion 5 16IRX9", brand: "Lenovo", category: "Gaming computers", processor: "Intel Core i7-14650HX", ram: "16 GB DDR5", storage: "1 TB NVMe SSD", graphics: "NVIDIA RTX 4060 8 GB", display: "16” WQXGA 165 Hz", price: 18990, oldPrice: null, stock: 3, available: true, featured: true, badge: "BEST-SELLER", description: "A powerful gaming laptop with a high-refresh-rate display, next-generation graphics and an efficient thermal design.", image: photo("photo-1593642632823-8f785ba67e45"), demo: true },
  { id: "demo-03", slug: "hp-pavilion-14", name: "Pavilion Plus 14", brand: "HP", category: "Laptops", processor: "AMD Ryzen 7 7840U", ram: "16 GB LPDDR5", storage: "512 GB NVMe SSD", graphics: "AMD Radeon 780M", display: "14” 2.8K OLED", price: 10990, oldPrice: null, stock: 8, available: true, featured: true, badge: "NEW", description: "A premium, lightweight laptop with a sharp OLED screen, all-day battery and plenty of power for demanding everyday tasks.", image: photo("photo-1517336714731-489689fd1ca8"), demo: true },
  { id: "demo-04", slug: "dell-xps-13", name: "XPS 13 9340", brand: "Dell", category: "Laptops", processor: "Intel Core Ultra 7 155H", ram: "16 GB LPDDR5x", storage: "512 GB NVMe SSD", graphics: "Intel Arc Graphics", display: "13.4” FHD+ Touch", price: 17990, oldPrice: 19490, stock: 2, available: true, featured: true, badge: "PROMO", description: "A beautifully crafted compact laptop with a virtually borderless display and refined performance for life on the move.", image: photo("photo-1496181133206-80ce9b88a853"), demo: true },
  { id: "demo-05", slug: "acer-aspire-5", name: "Aspire 5 A515", brand: "Acer", category: "Laptops", processor: "Intel Core i5-1335U", ram: "8 GB DDR5", storage: "512 GB NVMe SSD", graphics: "Intel Iris Xe", display: "15.6” FHD IPS", price: 6490, oldPrice: null, stock: 10, available: true, featured: false, badge: null, description: "Dependable everyday performance, a comfortable keyboard and a generous screen in a practical, well-balanced laptop.", image: photo("photo-1588872657578-7efd1f1555ed"), demo: true },
  { id: "demo-06", slug: "macbook-air-m3", name: "MacBook Air 13 M3", brand: "Apple", category: "Laptops", processor: "Apple M3 8-core", ram: "16 GB unified", storage: "512 GB SSD", graphics: "Apple GPU 10-core", display: "13.6” Liquid Retina", price: 16990, oldPrice: null, stock: 4, available: true, featured: false, badge: "NEW", description: "A silent, incredibly portable notebook with a brilliant display and smooth performance for work, study and creative projects.", image: photo("photo-1517336714731-489689fd1ca8"), demo: true },
  { id: "demo-07", slug: "msi-katana-15", name: "Katana 15 B13V", brand: "MSI", category: "Gaming computers", processor: "Intel Core i7-13620H", ram: "16 GB DDR5", storage: "1 TB NVMe SSD", graphics: "NVIDIA RTX 4070 8 GB", display: "15.6” FHD 144 Hz", price: 16990, oldPrice: 18490, stock: 2, available: true, featured: true, badge: "PROMO", description: "High-speed gaming performance with RTX graphics, a fast 144 Hz panel and ample storage for your growing game library.", image: photo("photo-1593642632823-8f785ba67e45"), demo: true },
  { id: "demo-08", slug: "hp-probook-450", name: "ProBook 450 G10", brand: "HP", category: "Laptops", processor: "Intel Core i5-1335U", ram: "16 GB DDR4", storage: "512 GB NVMe SSD", graphics: "Intel Iris Xe", display: "15.6” FHD IPS", price: 8490, oldPrice: null, stock: 5, available: true, featured: false, badge: null, description: "A reliable business notebook built for everyday productivity, secure workflows and comfortable all-day use.", image: photo("photo-1588872657578-7efd1f1555ed"), demo: true },
  { id: "demo-09", slug: "asus-rog-strix-g16", name: "ROG Strix G16", brand: "ASUS", category: "Gaming computers", processor: "Intel Core i9-14900HX", ram: "32 GB DDR5", storage: "1 TB NVMe SSD", graphics: "NVIDIA RTX 4070 8 GB", display: "16” QHD+ 240 Hz", price: 24990, oldPrice: null, stock: 1, available: true, featured: true, badge: "EXCLUSIVE", description: "Desktop-class gaming power in a striking chassis, paired with a vivid QHD+ panel built for ultra-smooth competitive play.", image: photo("photo-1593642632823-8f785ba67e45"), demo: true },
  { id: "demo-10", slug: "lenovo-ideapad-slim-3", name: "IdeaPad Slim 3", brand: "Lenovo", category: "Laptops", processor: "AMD Ryzen 5 7530U", ram: "8 GB DDR4", storage: "512 GB NVMe SSD", graphics: "AMD Radeon Graphics", display: "15.6” FHD IPS", price: 5790, oldPrice: null, stock: 12, available: true, featured: false, badge: null, description: "A slim, great-value laptop for studying, browsing and daily office work, with quick SSD storage and a comfortable display.", image: photo("photo-1496181133206-80ce9b88a853"), demo: true },
  { id: "demo-11", slug: "custom-creator-desktop", name: "Creator Studio R7", brand: "PC STORE", category: "Desktop computers", processor: "AMD Ryzen 7 7700X", ram: "32 GB DDR5", storage: "1 TB NVMe SSD", graphics: "NVIDIA RTX 4070 SUPER 12 GB", display: "Tower · Wi-Fi 6E", price: 21990, oldPrice: null, stock: 2, available: true, featured: true, badge: "ASSEMBLED", description: "A carefully balanced workstation for creative applications, streaming and high-performance multitasking.", image: photo("photo-1587202372775-e229f172b9d7"), demo: true },
  { id: "demo-12", slug: "custom-gaming-desktop", name: "Gaming Beast RTX", brand: "PC STORE", category: "Gaming computers", processor: "Intel Core i7-14700KF", ram: "32 GB DDR5", storage: "2 TB NVMe SSD", graphics: "NVIDIA RTX 4080 SUPER 16 GB", display: "Tower · ARGB fans", price: 32990, oldPrice: 34990, stock: 1, available: true, featured: true, badge: "PROMO", description: "A showcase gaming desktop assembled for high-frame-rate 4K play, advanced cooling and easy future upgrades.", image: photo("photo-1587202372775-e229f172b9d7"), demo: true },
  { id: "demo-13", slug: "dell-optiplex-7010", name: "OptiPlex 7010 SFF", brand: "Dell", category: "Desktop computers", processor: "Intel Core i5-13500", ram: "16 GB DDR4", storage: "512 GB NVMe SSD", graphics: "Intel UHD 770", display: "Small form factor", price: 8990, oldPrice: null, stock: 4, available: true, featured: false, badge: null, description: "Space-saving office computing with modern connectivity, quiet operation and a fast, dependable SSD.", image: photo("photo-1587202372775-e229f172b9d7"), demo: true },
  { id: "demo-14", slug: "hp-elitedesk-800", name: "EliteDesk 800 G9", brand: "HP", category: "Desktop computers", processor: "Intel Core i7-13700", ram: "16 GB DDR5", storage: "1 TB NVMe SSD", graphics: "Intel UHD 770", display: "Mini tower", price: 12990, oldPrice: null, stock: 3, available: true, featured: false, badge: null, description: "Business-ready performance in a clean, expandable tower for demanding office tasks and professional workflows.", image: photo("photo-1587202372775-e229f172b9d7"), demo: true },
  { id: "demo-15", slug: "lg-ultragear-27", name: "UltraGear 27GP850", brand: "LG", category: "Monitors", processor: "Nano IPS panel", ram: "—", storage: "—", graphics: "G-SYNC compatible", display: "27” QHD · 165 Hz", price: 4990, oldPrice: 5590, stock: 7, available: true, featured: true, badge: "PROMO", description: "A responsive QHD gaming monitor with vivid Nano IPS color and fluid motion for work and play.", image: photo("photo-1527443224154-c4a3942d3acf"), demo: true },
  { id: "demo-16", slug: "samsung-odyssey-g5", name: "Odyssey G5 32”", brand: "Samsung", category: "Monitors", processor: "VA curved panel", ram: "—", storage: "—", graphics: "AMD FreeSync", display: "32” QHD · 165 Hz", price: 5290, oldPrice: null, stock: 5, available: true, featured: false, badge: null, description: "An immersive curved display with crisp QHD detail and a fluid refresh rate for expansive gaming and entertainment.", image: photo("photo-1527443224154-c4a3942d3acf"), demo: true },
  { id: "demo-17", slug: "logitech-mx-master-3s", name: "MX Master 3S", brand: "Logitech", category: "Computer accessories", processor: "8K DPI sensor", ram: "—", storage: "—", graphics: "Wireless · Bluetooth", display: "USB-C rechargeable", price: 1190, oldPrice: null, stock: 15, available: true, featured: true, badge: "POPULAR", description: "An ergonomic, quiet wireless mouse with precise tracking, customizable controls and multi-device support.", image: photo("photo-1527814050087-3793815479db"), demo: true },
  { id: "demo-18", slug: "keychron-k2-pro", name: "Keychron K2 Pro", brand: "Keychron", category: "Computer accessories", processor: "Hot-swappable switches", ram: "—", storage: "—", graphics: "Bluetooth 5.1 · USB-C", display: "75% mechanical keyboard", price: 1390, oldPrice: null, stock: 9, available: true, featured: false, badge: null, description: "A compact mechanical keyboard with tactile switches, custom key mapping and wireless or wired connectivity.", image: photo("photo-1587829741301-dc798b83add3"), demo: true },
  { id: "demo-19", slug: "hyperx-cloud-iii", name: "Cloud III Wireless", brand: "HyperX", category: "Computer accessories", processor: "53 mm angled drivers", ram: "—", storage: "—", graphics: "2.4 GHz wireless", display: "Up to 120 h battery", price: 1690, oldPrice: 1890, stock: 6, available: true, featured: false, badge: "PROMO", description: "Comfortable wireless gaming audio with clear communication, immersive sound and long-lasting battery life.", image: photo("photo-1599669454699-248893623440"), demo: true },
  { id: "demo-20", slug: "razer-blackwidow-v4", name: "BlackWidow V4 X", brand: "Razer", category: "Computer accessories", processor: "Mechanical Green switches", ram: "—", storage: "—", graphics: "Razer Chroma RGB", display: "Full-size · 6 macros", price: 1490, oldPrice: null, stock: 4, available: true, featured: false, badge: null, description: "A full-size mechanical gaming keyboard with dedicated macro keys, immersive RGB lighting and durable switches.", image: photo("photo-1587829741301-dc798b83add3"), demo: true },
];

export const defaultSettings = {
  storeName: "PC STORE",
  whatsapp: "212602318801",
  logo: "/images/pc-store-logo.png",
  favicon: "/favicon-32x32.png",
  heroTitle: "اكتشف التكنولوجيا التي تناسبك",
  heroSubtitle: "اختيارات مدروسة، أداء موثوق، وتجربة تسوّق أسهل.",
  heroBackground: "/images/hero-main.jpg",
  accentColor: "#E60012",
};

export function formatMadPrice(value: number): string {
  return `${new Intl.NumberFormat("fr-MA").format(value)} DH`;
}

export function normalizeWhatsAppNumber(value: unknown): string {
  const number = typeof value === "string" ? value.replace(/\D/g, "") : "";
  return !/^\d{8,16}$/.test(number) || number === "212600000000"
    ? defaultSettings.whatsapp
    : number;
}

export const defaultCategories = [
  "Laptops",
  "Desktop computers",
  "Gaming computers",
  "Monitors",
  "Computer accessories",
];

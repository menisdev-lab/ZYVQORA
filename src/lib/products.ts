export type Product = {
  id: string;
  name: string;
  model: string;
  category: string;
  storage: string;
  color: string;
  price: number;
  stock: number;
  description: string;
  image: string;
  vendor: string;
  vendorId: string;
  featured?: boolean;
  phones?: boolean;
};

export const PRODUCTS: Product[] = [
  { id: "iphone-16-pro", name: "iPhone 16 Pro", model: "A3101", category: "iPhone", storage: "256GB", color: "Desert Titanium", price: 459999, stock: 18, phones: true, featured: true, vendor: "ZYVQORA Official", vendorId: "official", description: "A18 Pro. Titanium. Camera Control. The most advanced iPhone we have ever brought to Pakistan.", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1200&q=80" },
  { id: "iphone-16", name: "iPhone 16", model: "A3081", category: "iPhone", storage: "128GB", color: "Ultramarine", price: 329999, stock: 24, phones: true, featured: true, vendor: "ZYVQORA Official", vendorId: "official", description: "A18 chip. Camera Control. Action button. Built for Apple Intelligence.", image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8b?w=1200&q=80" },
  { id: "iphone-15-pro", name: "iPhone 15 Pro", model: "A3104", category: "iPhone", storage: "256GB", color: "Natural Titanium", price: 389999, stock: 12, phones: true, vendor: "Karachi Apple Hub", vendorId: "v-khi", description: "A17 Pro. USB-C. Titanium design. Action button.", image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=1200&q=80" },
  { id: "ipad-pro-m4", name: "iPad Pro M4", model: "iPad Pro 13", category: "iPad", storage: "512GB", color: "Space Black", price: 519999, stock: 8, featured: true, vendor: "ZYVQORA Official", vendorId: "official", description: "Ultra Retina XDR. M4. Thinnest Apple product ever.", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200&q=80" },
  { id: "ipad-air", name: "iPad Air M2", model: "iPad Air 13", category: "iPad", storage: "256GB", color: "Blue", price: 249999, stock: 14, vendor: "Lahore Gadgets", vendorId: "v-lhr", description: "M2 performance. Liquid Retina. Apple Pencil Pro.", image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=1200&q=80" },
  { id: "macbook-pro-16", name: "MacBook Pro 16", model: "M4 Max", category: "MacBook", storage: "1TB", color: "Space Black", price: 899999, stock: 6, featured: true, vendor: "ZYVQORA Official", vendorId: "official", description: "M4 Max. Liquid Retina XDR. Studio-class performance.", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80" },
  { id: "macbook-air-15", name: "MacBook Air 15", model: "M3", category: "MacBook", storage: "512GB", color: "Midnight", price: 449999, stock: 11, vendor: "Islamabad Tech", vendorId: "v-isb", description: "Silent. Thin. All-day battery. M3.", image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=1200&q=80" },
  { id: "imac-24", name: "iMac 24", model: "M4", category: "iMac", storage: "512GB", color: "Silver", price: 529999, stock: 5, vendor: "ZYVQORA Official", vendorId: "official", description: "4.5K Retina. M4. Seven vibrant finishes.", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&q=80" },
  { id: "watch-ultra-2", name: "Apple Watch Ultra 2", model: "49mm", category: "Apple Watch", storage: "64GB", color: "Natural Titanium", price: 219999, stock: 20, featured: true, vendor: "ZYVQORA Official", vendorId: "official", description: "S9. Precision dual-frequency GPS. 36-hour battery.", image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=1200&q=80" },
  { id: "watch-s10", name: "Apple Watch Series 10", model: "46mm", category: "Apple Watch", storage: "64GB", color: "Jet Black", price: 129999, stock: 22, vendor: "Karachi Apple Hub", vendorId: "v-khi", description: "Thinnest watch. Wide-angle OLED. Sleep apnea notifications.", image: "https://images.unsplash.com/photo-1551816230-ef5d5aff57ce?w=1200&q=80" },
  { id: "airpods-pro-2", name: "AirPods Pro 2", model: "USB-C", category: "AirPods", storage: "—", color: "White", price: 74999, stock: 40, featured: true, vendor: "ZYVQORA Official", vendorId: "official", description: "H2. Adaptive Audio. USB-C MagSafe case.", image: "https://images.unsplash.com/photo-1600294037681-c81c4d784e0c?w=1200&q=80" },
  { id: "airpods-max", name: "AirPods Max", model: "USB-C", category: "AirPods", storage: "—", color: "Midnight", price: 179999, stock: 9, vendor: "Lahore Gadgets", vendorId: "v-lhr", description: "Computational audio. Personalized Spatial Audio.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80" },
  { id: "magsafe-charger", name: "MagSafe Charger", model: "25W", category: "Chargers", storage: "—", color: "White", price: 14999, stock: 60, vendor: "ZYVQORA Official", vendorId: "official", description: "Magnetic alignment. Fast wireless charging for iPhone.", image: "https://images.unsplash.com/photo-1586816879360-004f5b0c000e?w=1200&q=80" },
  { id: "usb-c-cable", name: "USB-C Charge Cable", model: "2m", category: "Cables", storage: "—", color: "White", price: 7999, stock: 80, vendor: "ZYVQORA Official", vendorId: "official", description: "Braided USB-C to USB-C. 240W capable.", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=1200&q=80" },
  { id: "magic-keyboard", name: "Magic Keyboard", model: "iPad Pro 13", category: "Accessories", storage: "—", color: "Black", price: 89999, stock: 15, vendor: "Islamabad Tech", vendorId: "v-isb", description: "Backlit keys. Trackpad. Floating cantilever.", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&q=80" },
  { id: "apple-pencil-pro", name: "Apple Pencil Pro", model: "Pro", category: "Accessories", storage: "—", color: "White", price: 42999, stock: 25, vendor: "ZYVQORA Official", vendorId: "official", description: "Squeeze. Barrel roll. Haptic feedback.", image: "https://images.unsplash.com/photo-1621761191319-c6fb62004588?w=1200&q=80" },
];

export const formatPKR = (n: number) =>
  "Rs " + n.toLocaleString("en-PK");

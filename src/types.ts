export interface Order {
  id: string; // Firestore document ID
  orderId: string; // IBSL-XXXX format
  customerName: string;
  phone: string;
  whatsapp?: string;
  address: string;
  city: string;
  state: string;
  price: number; // Defaults to 78000
  status: "Pending" | "Dispatched" | "Delivered" | "Cancelled";
  timestamp: number; // millisecond epoch
}

export interface ProductFeature {
  title: string;
  description: string;
  icon: string; // Lucide icon name
  badgeColor: string; // Tailwind bg/text color pair
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  images: string[];
  stock: number;
  categoryId: number;
  status: 'Active' | 'Draft';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  totalSpent: number;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  itemCount: number;
}

export interface Page {
    id: number;
    title: string;
    content: string;
    status: 'Published' | 'Draft';
    seoTitle: string;
    seoDescription: string;
}

export interface Discount {
    id: number;
    code: string;
    type: 'Percentage' | 'Fixed Amount';
    value: number;
    status: 'Active' | 'Expired';
    uses: number;
}

export interface AdminUser {
    id: number;
    name: string;
    email: string;
    role: 'Admin' | 'Manager' | 'Staff';
    status: 'Active' | 'Inactive';
}

export interface SalesDataPoint {
    label: string;
    value: number;
}

export interface NavigationLink {
    id: number;
    title: string;
    url: string;
}

export interface NavigationMenu {
    id: number;
    title: string;
    links: NavigationLink[];
}

export interface HeroSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  buttonText: string;
}
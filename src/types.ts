export type Language = 'th' | 'en' | 'my';

export type PageRoute = 'summary' | 'products' | 'quotation' | 'auth';

export type ProductCategory = 'fresh' | 'grilled';

export interface Product {
  id: string;
  code: string;
  th: string;
  en: string;
  my: string;
  protein: number;
  pack: string;
  price: number;
  cat: ProductCategory;
  img: string;
}

export interface CartItem {
  id: string;
  qty: number;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  desc: string;
  amount: number;
  date: string;
  category: string;
  totalKg?: number;
}

export interface QuotationCustomer {
  companyName: string;
  contactName: string;
  phone: string;
  address: string;
  deliveryDate: string;
  paymentTerms: string;
  notes: string;
  includeVat: boolean;
}

export interface UserProfile {
  email: string;
  name: string;
  branch: string;
  role: string;
}

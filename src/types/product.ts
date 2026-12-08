export type ProductStatus = 'on' | 'off';

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  status: ProductStatus;
  description: string;
  createTime: string;
}

export type ProductFormData = Omit<Product, 'id' | 'createTime'>;
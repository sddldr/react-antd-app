import { useCrud } from './useCrud';
import type { Product, ProductFormData } from '../types/product';
import { mockProducts } from '../utils/mockProducts';

export function useProducts() {
  const {
    items,
    add,
    update,
    remove,
  } = useCrud<Product, ProductFormData>(
    mockProducts,
    'react-admin-products',
    (data) => ({
      ...data,
      id: Date.now(),
      createTime: new Date().toLocaleString(),
    })
  );

  return {
    products: items,
    addProduct: add,
    updateProduct: update,
    deleteProduct: remove,
  };
}
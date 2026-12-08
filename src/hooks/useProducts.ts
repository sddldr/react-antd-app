import { useEffect, useState } from 'react';
import { mockProducts } from '../utils/mockProducts';
import type { Product, ProductFormData } from '../types/product';

const STORAGE_KEY = 'product-list';

function getInitialProducts(): Product[] {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : mockProducts;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(getInitialProducts);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  // 新增
  const addProduct = (data: ProductFormData) => {
    const newProduct: Product = {
      ...data,
      id: Date.now(),
      createTime: new Date().toISOString().slice(0, 10),
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  // 编辑
  const updateProduct = (id: number, data: ProductFormData) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...data } : item,
      ),
    );
  };

  // 删除
  const deleteProduct = (id: number) => {
    setProducts((prev) =>
      prev.filter((item) => item.id !== id),
    );
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}
import type { Product } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'MacBook Pro',
    price: 14999,
    stock: 20,
    category: '电子产品',
    status: 'on',
    description: 'Apple 笔记本电脑',
    createTime: '2026-12-01',
  },
  {
    id: 2,
    name: 'iPhone 17',
    price: 5999,
    stock: 50,
    category: '电子产品',
    status: 'on',
    description: 'Apple 手机',
    createTime: '2026-12-02',
  },
  {
    id: 3,
    name: '机械键盘',
    price: 399,
    stock: 100,
    category: '电脑配件',
    status: 'off',
    description: '机械键盘',
    createTime: '2026-12-03',
  },
  {
    id: 4,
    name: '无线鼠标',
    price: 199,
    stock: 80,
    category: '电脑配件',
    status: 'on',
    description: '无线办公鼠标',
    createTime: '2026-12-04',
  },
];
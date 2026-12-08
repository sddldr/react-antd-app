import type { User } from '../types/user';

export const mockUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    password: '123456',
    role: 'admin',
    token: 'admin-token',
    email: 'admin@example.com',
    status: 'active',
    createTime: '2026-12-01',
  },
  {
    id: 2,
    username: 'zhangsan',
    password: '123456',
    role: 'user',
    token: 'user-token',
    email: 'zhangsan@example.com',
    status: 'active',
    createTime: '2026-12-02',
  },
  {
    id: 3,
    username: 'lisi',
    password: '123456',
    role: 'user',
    token: 'lisi-token',
    email: 'lisi@example.com',
    status: 'disabled',
    createTime: '2026-12-03',
  },
];
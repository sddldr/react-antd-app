import type { User } from '../types/user';

export const mockUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    password: '123456',
    role: 'admin',
    token: 'admin-token',
  },
  {
    id: 2,
    username: 'user',
    password: '123456',
    role: 'user',
    token: 'user-token',
  },
];
export type Role = 'admin' | 'user';

export interface User {
  id: number;
  username: string;
  password: string;
  role: Role;
  token: string;
}

export interface LoginParams {
  username: string;
  password: string;
}
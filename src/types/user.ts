export type Role = 'admin' | 'user';

export interface User {
  id: number;
  username: string;
  password: string;
  role: Role;
  token: string;
  email: string;
  status: 'active' | 'disabled';
  createTime: string;
}
export interface LoginParams {
  username: string;
  password: string;
}

export type UserFormData = Pick<
  User,
  'username' | 'email' | 'role' | 'status'
>;
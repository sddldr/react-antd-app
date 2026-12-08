import { useCrud } from './useCrud';
import type { User, UserFormData } from '../types/user';
import { mockUsers } from '../utils/mock';

export function useUsers() {
  const {
    items,
    add,
    update,
    remove,
  } = useCrud<User, UserFormData>(
    mockUsers,
    'react-admin-users',
    (data) => ({
      ...data,
      id: Date.now(),
      password: '123456',
      token: '',
      createTime: new Date().toLocaleString(),
    })
  );

  return {
    users: items,
    addUser: add,
    updateUser: update,
    deleteUser: remove,
  };
}
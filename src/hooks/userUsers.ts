import { useEffect, useState } from 'react';
import { mockUsers } from '../utils/mock';
import type { User, UserFormData } from '../types/user';

const STORAGE_KEY = 'user-list';

function getInitialUsers(): User[] {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : mockUsers;
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>(getInitialUsers);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // 新增
  const addUser = (data: UserFormData) => {
    const newUser: User = {
      ...data,
      id: Date.now(),
      password: '123456',
      token: '',
      createTime: new Date().toISOString().slice(0, 10),
    };

    setUsers((prev) => [...prev, newUser]);
  };

  // 编辑
  const updateUser = (id: number, data: UserFormData) => {
    setUsers((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...data } : item,
      ),
    );
  };

  // 删除
  const deleteUser = (id: number) => {
    setUsers((prev) =>
      prev.filter((item) => item.id !== id),
    );
  };

  return {
    users,
    addUser,
    updateUser,
    deleteUser,
  };
}
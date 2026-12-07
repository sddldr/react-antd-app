import { mockUsers } from '../utils/mock';
import type { LoginParams } from '../types/user';

export function login(params: LoginParams) {
  return new Promise((resolve, reject) => {
    const user = mockUsers.find(
      (item) =>
        item.username === params.username &&
        item.password === params.password,
    );

    if (user) {
      const { ...userInfo } = user;

      resolve(userInfo);
    } else {
      reject(new Error('用户名或密码错误'));
    }
  });
}
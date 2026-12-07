import type { Role } from '../types/user';

export type Permission =
  | 'user:add'
  | 'user:edit'
  | 'user:delete'
  | 'product:add'
  | 'product:edit'
  | 'product:delete';

const rolePermissions: Record<Role, Permission[]> = {
  admin: [
    'user:add',
    'user:edit',
    'user:delete',
    'product:add',
    'product:edit',
    'product:delete',
  ],
  user: [],
};

export function hasPermission(
  role: Role | undefined,
  permission: Permission,
) {
  if (!role) return false;

  return rolePermissions[role].includes(permission);
}
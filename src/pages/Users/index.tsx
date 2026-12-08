import { useMemo, useState } from 'react';
import {
  Button,
  Input,
  Table,
  Space,
  Tag,
  Popconfirm,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';

import type { User, UserFormData } from '../../types/user';
import { useUsers } from '../../hooks/userUsers';
import { useUserStore } from '../../stores/userStore';
import { hasPermission } from '../../utils/permission';
import UserModal from './UserModal';

function Users() {
  const { users, addUser, updateUser, deleteUser } = useUsers();

  const userInfo = useUserStore((state) => state.userInfo);

  const [keyword, setKeyword] = useState('');
  const [open, setOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // 搜索
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.username.toLowerCase().includes(keyword.toLowerCase()),
    );
  }, [users, keyword]);

  // 新增
  const handleAdd = () => {
    setCurrentUser(null);
    setOpen(true);
  };

  // 编辑
  const handleEdit = (user: User) => {
    setCurrentUser(user);
    setOpen(true);
  };

  // 提交表单
  const handleSubmit = (values: UserFormData) => {
    if (currentUser) {
      updateUser(currentUser.id, values);
      message.success('修改成功');
    } else {
      addUser(values);
      message.success('新增成功');
    }

    setOpen(false);
  };

  // 删除
  const handleDelete = (id: number) => {
    deleteUser(id);
    message.success('删除成功');
  };

  const columns: ColumnsType<User> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '角色',
      dataIndex: 'role',
      render: (role: User['role']) =>
        role === 'admin' ? '管理员' : '普通用户',
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status: User['status']) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
          {status === 'active' ? '正常' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          {hasPermission(userInfo?.role, 'user:edit') && (
            <Button type="link" onClick={() => handleEdit(record)}>
              编辑
            </Button>
          )}

          {hasPermission(userInfo?.role, 'user:delete') && (
            <Popconfirm
              title="确定删除这个用户吗？"
              onConfirm={() => handleDelete(record.id)}
            >
              <Button type="link" danger>
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h2>用户管理</h2>

      <Space style={{ marginBottom: 16, width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
        <Input
          placeholder="请输入用户名"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          allowClear
        />

        {hasPermission(userInfo?.role, 'user:add') && (
          <Button type="primary" onClick={handleAdd}>
            新增用户
          </Button>
        )}
      </Space>

      <Table<User>
        rowKey="id"
        columns={columns}
        dataSource={filteredUsers}
        pagination={{
          pageSize: 5,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />

      <UserModal
        open={open}
        currentUser={currentUser}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default Users;
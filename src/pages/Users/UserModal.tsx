import { Modal, Form, Input, Select } from 'antd';
import type { User, UserFormData } from '../../types/user';

interface Props {
  open: boolean;
  currentUser?: User | null;
  onCancel: () => void;
  onSubmit: (values: UserFormData) => void;
}

function UserModal({
  open,
  currentUser,
  onCancel,
  onSubmit,
}: Props) {
  const [form] = Form.useForm<UserFormData>();

  const handleOk = async () => {
    const values = await form.validateFields();
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Modal
      title={currentUser ? '编辑用户' : '新增用户'}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          username: currentUser?.username ?? '',
          email: currentUser?.email ?? '',
          role: currentUser?.role ?? 'user',
          status: currentUser?.status ?? 'active',
        }}
      >
        <Form.Item
          name="username"
          label="用户名"
          rules={[{ required: true, message: '请输入用户名' }]}
        >
          <Input placeholder="请输入用户名" />
        </Form.Item>

        <Form.Item
          name="email"
          label="邮箱"
          rules={[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '邮箱格式不正确' },
          ]}
        >
          <Input placeholder="请输入邮箱" />
        </Form.Item>

        <Form.Item name="role" label="角色">
          <Select
            options={[
              { label: '管理员', value: 'admin' },
              { label: '普通用户', value: 'user' },
            ]}
          />
        </Form.Item>

        <Form.Item name="status" label="状态">
          <Select
            options={[
              { label: '正常', value: 'active' },
              { label: '禁用', value: 'disabled' },
            ]}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default UserModal;
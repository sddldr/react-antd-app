import { Button, Form, Input, message, Card } from 'antd';
import { useNavigate } from 'react-router';
import { login } from '../../api/user';
import { useUserStore } from '../../stores/userStore';
import type { LoginParams, User } from '../../types/user';

function Login() {
  const navigate = useNavigate();
  const setUserInfo = useUserStore(
    (state) => state.setUserInfo,
  );

  const onFinish = async (values: LoginParams) => {
    try {
      const user = (await login(values)) as Omit<User, 'password'>;

      setUserInfo({
        ...user,
        password: '',
      });

      message.success('登录成功');

      navigate('/dashboard');
    } catch (error) {
      message.error(
        error instanceof Error ? error.message : '登录失败',
      );
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <Card title="React Admin 登录" style={{ width: 360 }}>
        <Form
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            username: 'admin',
            password: '123456',
          }}
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            登录
          </Button>
        </Form>
      </Card>
    </div>
  );
}

export default Login;
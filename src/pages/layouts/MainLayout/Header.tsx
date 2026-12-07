import { Layout, Dropdown, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';

function Header() {
  const items = [
    {
      key: 'profile',
      label: '个人中心',
    },
    {
      key: 'logout',
      label: '退出登录',
    },
  ];

  return (
    <Layout.Header
      style={{
        background: '#fff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <h3>React Admin</h3>

      <Dropdown menu={{ items }}>
        <Avatar icon={<UserOutlined />} />
      </Dropdown>
    </Layout.Header>
  );
}

export default Header;
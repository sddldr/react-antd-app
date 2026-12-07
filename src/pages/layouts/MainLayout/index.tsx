import { Layout } from 'antd';
import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import Header from './Header';

const { Sider, Content } = Layout;

function MainLayout() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="dark">
        <div
          style={{
            color: '#fff',
            padding: 20,
            fontSize: 18,
          }}
        >
          React Admin
        </div>

        <Sidebar />
      </Sider>

      <Layout>
        <Header />

        <Content style={{ padding: 24 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}

export default MainLayout;
import { Layout, Dropdown, Avatar } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import { useUserStore } from "../../../stores/userStore";

function Header() {
  const navigate = useNavigate();
  const logout = useUserStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };
  const items = [
    {
      key: "profile",
      label: "个人中心",
    },
    {
      key: "logout",
      label: "退出登录",
      onClick: handleLogout,
    },
  ];

  return (
    <Layout.Header
      style={{
        background: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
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

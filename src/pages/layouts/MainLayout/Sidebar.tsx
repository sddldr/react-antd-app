import { Menu } from "antd";
import {
  HomeOutlined,
  UserOutlined,
  ShoppingOutlined,
  SafetyOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    {
      key: "/dashboard",
      icon: <HomeOutlined />,
      label: "首页",
    },
    {
      key: "/users",
      icon: <UserOutlined />,
      label: "用户管理",
    },
    {
      key: "/products",
      icon: <ShoppingOutlined />,
      label: "商品管理",
    },
    {
      key: "/roles",
      icon: <SafetyOutlined />,
      label: "角色管理",
    },
  ];

  return (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[location.pathname]}
      items={items}
      onClick={({ key }) => navigate(key)}
    />
  );
}

export default Sidebar;

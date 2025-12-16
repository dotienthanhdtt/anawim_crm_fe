import React from 'react';
import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePermission } from '@/hooks/usePermission';
import { menuItems } from '@/config/menu';
import { APP_NAME } from '@/config/constants';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { hasPermission } = usePermission();

  const filterMenuItems = (items: typeof menuItems): typeof menuItems => {
    return items
      .filter((item) => {
        if (item.permission && !hasPermission(item.permission)) {
          return false;
        }
        return true;
      })
      .map((item) => {
        if (item.children) {
          const filteredChildren = filterMenuItems(item.children as typeof menuItems);
          if (filteredChildren.length === 0) return null;
          return { ...item, children: filteredChildren };
        }
        return item;
      })
      .filter(Boolean) as typeof menuItems;
  };

  const filteredMenuItems = filterMenuItems(menuItems);

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      className="!bg-white shadow-md"
      width={250}
    >
      <div className="h-16 flex items-center justify-center border-b">
        <h1 className={`font-bold text-primary ${collapsed ? 'text-lg' : 'text-xl'}`}>
          {collapsed ? 'CRM' : APP_NAME}
        </h1>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={['reports', 'settings']}
        items={filteredMenuItems}
        onClick={({ key }) => navigate(key)}
        className="border-r-0"
      />
    </Sider>
  );
};

export default Sidebar;

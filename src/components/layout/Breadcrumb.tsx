import React from 'react';
import { Breadcrumb as AntBreadcrumb } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { HomeOutlined } from '@ant-design/icons';

const breadcrumbNameMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/leads': 'Quản lý Lead',
  '/students': 'Học viên',
  '/courses': 'Khóa học',
  '/classes': 'Lớp học',
  '/attendance': 'Điểm danh',
  '/payments': 'Thanh toán',
  '/reports': 'Báo cáo',
  '/reports/leads': 'Báo cáo Lead',
  '/reports/revenue': 'Doanh thu',
  '/reports/attendance': 'Điểm danh',
  '/users': 'Người dùng',
  '/roles': 'Vai trò',
  '/branches': 'Chi nhánh',
};

const Breadcrumb: React.FC = () => {
  const location = useLocation();
  const pathSnippets = location.pathname.split('/').filter((i) => i);

  const breadcrumbItems = [
    {
      key: 'home',
      title: (
        <Link to="/">
          <HomeOutlined />
        </Link>
      ),
    },
    ...pathSnippets.map((_, index) => {
      const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
      const isLast = index === pathSnippets.length - 1;
      const name = breadcrumbNameMap[url] || pathSnippets[index];

      return {
        key: url,
        title: isLast ? name : <Link to={url}>{name}</Link>,
      };
    }),
  ];

  return <AntBreadcrumb items={breadcrumbItems} />;
};

export default Breadcrumb;

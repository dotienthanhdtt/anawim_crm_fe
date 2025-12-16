import {
  DashboardOutlined,
  PhoneOutlined,
  SolutionOutlined,
  BookOutlined,
  ScheduleOutlined,
  CheckSquareOutlined,
  DollarOutlined,
  BarChartOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

type MenuItem = Required<MenuProps>['items'][number] & {
  permission?: string;
  children?: MenuItem[];
};

export const menuItems: MenuItem[] = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: '/leads',
    icon: <PhoneOutlined />,
    label: 'Quản lý Lead',
    permission: 'lead.read',
  },
  {
    key: '/students',
    icon: <SolutionOutlined />,
    label: 'Học viên',
    permission: 'student.read',
  },
  {
    key: '/courses',
    icon: <BookOutlined />,
    label: 'Khóa học',
    permission: 'course.read',
  },
  {
    key: '/classes',
    icon: <ScheduleOutlined />,
    label: 'Lớp học',
    permission: 'class.read',
  },
  {
    key: '/attendance',
    icon: <CheckSquareOutlined />,
    label: 'Điểm danh',
    permission: 'attendance.read',
  },
  {
    key: '/payments',
    icon: <DollarOutlined />,
    label: 'Thanh toán',
    permission: 'payment.read',
  },
  {
    key: 'reports',
    icon: <BarChartOutlined />,
    label: 'Báo cáo',
    children: [
      { key: '/reports/leads', label: 'Báo cáo Lead', permission: 'report.lead' },
      { key: '/reports/revenue', label: 'Doanh thu', permission: 'report.revenue' },
      { key: '/reports/attendance', label: 'Điểm danh', permission: 'report.attendance' },
    ],
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Cài đặt',
    children: [
      { key: '/users', label: 'Người dùng', permission: 'user.read' },
      { key: '/roles', label: 'Vai trò', permission: 'role.read' },
      { key: '/branches', label: 'Chi nhánh', permission: 'branch.read' },
    ],
  },
];

import React from 'react';
import { Space, Button, Popconfirm, Tooltip } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import PermissionGuard from '@/components/common/PermissionGuard';

interface TableActionsProps {
  module: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const TableActions: React.FC<TableActionsProps> = ({ module, onView, onEdit, onDelete }) => {
  return (
    <Space size="small">
      {onView && (
        <Tooltip title="Xem">
          <Button type="text" size="small" icon={<EyeOutlined />} onClick={onView} />
        </Tooltip>
      )}
      {onEdit && (
        <PermissionGuard permission={`${module}.update`}>
          <Tooltip title="Sửa">
            <Button type="text" size="small" icon={<EditOutlined />} onClick={onEdit} />
          </Tooltip>
        </PermissionGuard>
      )}
      {onDelete && (
        <PermissionGuard permission={`${module}.delete`}>
          <Popconfirm
            title="Xác nhận xóa?"
            description="Bạn có chắc chắn muốn xóa?"
            onConfirm={onDelete}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Xóa">
              <Button type="text" size="small" icon={<DeleteOutlined />} danger />
            </Tooltip>
          </Popconfirm>
        </PermissionGuard>
      )}
    </Space>
  );
};

export default TableActions;

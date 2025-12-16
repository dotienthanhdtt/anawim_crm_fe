import { ProTable } from '@ant-design/pro-components';
import type { ProTableProps, ProColumns } from '@ant-design/pro-components';
import { Button } from 'antd';
import { PlusOutlined, DownloadOutlined } from '@ant-design/icons';
import PermissionGuard from '@/components/common/PermissionGuard';
import TableActions from './TableActions';

interface DataTableProps<T> extends Omit<ProTableProps<T, any>, 'columns'> {
  columns: ProColumns<T>[];
  module: string;
  createPath?: string;
  onCreate?: () => void;
  onView?: (record: T) => void;
  onEdit?: (record: T) => void;
  onDelete?: (record: T) => void;
  onExport?: () => void;
}

function DataTable<T extends { id: string }>({
  columns,
  module,
  createPath,
  onCreate,
  onView,
  onEdit,
  onDelete,
  onExport,
  ...props
}: DataTableProps<T>) {
  const actionColumn: ProColumns<T> = {
    title: 'Thao tác',
    key: 'action',
    fixed: 'right',
    width: 120,
    hideInSearch: true,
    render: (_, record) => (
      <TableActions
        module={module}
        onView={onView ? () => onView(record) : undefined}
        onEdit={onEdit ? () => onEdit(record) : undefined}
        onDelete={onDelete ? () => onDelete(record) : undefined}
      />
    ),
  };

  const allColumns = [...columns, actionColumn];

  return (
    <ProTable<T>
      {...props}
      columns={allColumns}
      search={{
        labelWidth: 'auto',
        defaultCollapsed: false,
      }}
      toolBarRender={() => [
        onExport && (
          <Button key="export" icon={<DownloadOutlined />} onClick={onExport}>
            Xuất Excel
          </Button>
        ),
        (createPath || onCreate) && (
          <PermissionGuard permission={`${module}.create`} key="create">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={onCreate}
            >
              Thêm mới
            </Button>
          </PermissionGuard>
        ),
      ]}
      pagination={{
        defaultPageSize: 20,
        showSizeChanger: true,
        showTotal: (total) => `Tổng ${total} bản ghi`,
      }}
      dateFormatter="string"
      rowKey="id"
    />
  );
}

export default DataTable;

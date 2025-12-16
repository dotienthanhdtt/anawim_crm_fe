import { Modal } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

interface ConfirmModalProps {
  title?: string;
  content?: string;
  onConfirm: () => void | Promise<void>;
  okText?: string;
  cancelText?: string;
  danger?: boolean;
}

export const showConfirmModal = ({
  title = 'Xác nhận',
  content = 'Bạn có chắc chắn?',
  onConfirm,
  okText = 'Xác nhận',
  cancelText = 'Hủy',
  danger = false,
}: ConfirmModalProps) => {
  Modal.confirm({
    title,
    icon: <ExclamationCircleOutlined />,
    content,
    okText,
    cancelText,
    okButtonProps: { danger },
    onOk: onConfirm,
  });
};

export default showConfirmModal;

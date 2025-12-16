import React from 'react';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

interface LoadingProps {
  fullscreen?: boolean;
  tip?: string;
}

const Loading: React.FC<LoadingProps> = ({ fullscreen = false, tip = 'Đang tải...' }) => {
  const spinner = <LoadingOutlined style={{ fontSize: 32 }} spin />;

  if (fullscreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
        <Spin indicator={spinner} tip={tip} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-8">
      <Spin indicator={spinner} tip={tip} />
    </div>
  );
};

export default Loading;

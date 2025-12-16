import React from 'react';
import { Card } from 'antd';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { APP_NAME } from '@/config/constants';

const AuthLayout: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Card className="w-full max-w-md shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary">{APP_NAME}</h1>
          <p className="text-gray-500 mt-2">Đăng nhập vào hệ thống</p>
        </div>
        {/* Login form will be implemented here */}
        <p className="text-center text-gray-400">Login form placeholder</p>
      </Card>
    </div>
  );
};

export default AuthLayout;

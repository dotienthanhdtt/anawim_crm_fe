import { useAppSelector } from '@/store/hooks';

export const usePermission = () => {
  const { user } = useAppSelector((state) => state.auth);
  const permissions = user?.permissions || [];

  const hasPermission = (permission: string): boolean => {
    return permissions.includes(permission) || permissions.includes('*');
  };

  const hasAnyPermission = (permissionList: string[]): boolean => {
    return permissionList.some((p) => hasPermission(p));
  };

  const hasAllPermissions = (permissionList: string[]): boolean => {
    return permissionList.every((p) => hasPermission(p));
  };

  return {
    permissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
};

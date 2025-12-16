export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface Branch extends BaseEntity {
  name: string;
  code: string;
  phone?: string;
  email?: string;
  address: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Role extends BaseEntity {
  name: string;
  description?: string;
  scopeType: 'GLOBAL' | 'BRANCH';
  isSystem: boolean;
}

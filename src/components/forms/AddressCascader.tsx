import React from 'react';
import { Form, Cascader } from 'antd';
import { Control, Controller, FieldError } from 'react-hook-form';

interface AddressCascaderProps {
  name: string;
  control: Control<any>;
  label: string;
  options: any[]; // Will be populated from API
  error?: FieldError;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

const AddressCascader: React.FC<AddressCascaderProps> = ({
  name,
  control,
  label,
  options,
  error,
  required = false,
  disabled = false,
  placeholder = 'Chọn Tỉnh/Thành - Quận/Huyện - Phường/Xã',
}) => {
  return (
    <Form.Item
      label={label}
      required={required}
      validateStatus={error ? 'error' : undefined}
      help={error?.message}
    >
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Cascader
            {...field}
            options={options}
            placeholder={placeholder}
            disabled={disabled}
            showSearch
          />
        )}
      />
    </Form.Item>
  );
};

export default AddressCascader;

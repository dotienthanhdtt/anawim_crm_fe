import React from 'react';
import { Form, Select } from 'antd';
import { Control, Controller, FieldError } from 'react-hook-form';
import type { SelectOption } from '@/types/common.types';

interface FormSelectProps {
  name: string;
  control: Control<any>;
  label: string;
  options: SelectOption[];
  placeholder?: string;
  error?: FieldError;
  required?: boolean;
  disabled?: boolean;
  mode?: 'multiple' | 'tags';
  loading?: boolean;
  allowClear?: boolean;
}

const FormSelect: React.FC<FormSelectProps> = ({
  name,
  control,
  label,
  options,
  placeholder,
  error,
  required = false,
  disabled = false,
  mode,
  loading = false,
  allowClear = true,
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
          <Select
            {...field}
            mode={mode}
            placeholder={placeholder}
            disabled={disabled}
            loading={loading}
            allowClear={allowClear}
            options={options}
            showSearch
            filterOption={(input, option) =>
              (option?.label ?? '').toString().toLowerCase().includes(input.toLowerCase())
            }
          />
        )}
      />
    </Form.Item>
  );
};

export default FormSelect;

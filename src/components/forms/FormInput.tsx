import React from 'react';
import { Form, Input } from 'antd';
import { Control, Controller, FieldError } from 'react-hook-form';

interface FormInputProps {
  name: string;
  control: Control<any>;
  label: string;
  placeholder?: string;
  error?: FieldError;
  type?: 'text' | 'email' | 'password';
  required?: boolean;
  disabled?: boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  name,
  control,
  label,
  placeholder,
  error,
  type = 'text',
  required = false,
  disabled = false,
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
        render={({ field }) =>
          type === 'password' ? (
            <Input.Password {...field} placeholder={placeholder} disabled={disabled} />
          ) : (
            <Input {...field} type={type} placeholder={placeholder} disabled={disabled} />
          )
        }
      />
    </Form.Item>
  );
};

export default FormInput;

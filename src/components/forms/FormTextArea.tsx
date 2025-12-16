import React from 'react';
import { Form, Input } from 'antd';
import { Control, Controller, FieldError } from 'react-hook-form';

const { TextArea } = Input;

interface FormTextAreaProps {
  name: string;
  control: Control<any>;
  label: string;
  placeholder?: string;
  error?: FieldError;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
}

const FormTextArea: React.FC<FormTextAreaProps> = ({
  name,
  control,
  label,
  placeholder,
  error,
  required = false,
  disabled = false,
  rows = 4,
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
          <TextArea {...field} placeholder={placeholder} disabled={disabled} rows={rows} />
        )}
      />
    </Form.Item>
  );
};

export default FormTextArea;

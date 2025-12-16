import React from 'react';
import { Form, DatePicker } from 'antd';
import { Control, Controller, FieldError } from 'react-hook-form';
import dayjs from 'dayjs';

interface FormDatePickerProps {
  name: string;
  control: Control<any>;
  label: string;
  placeholder?: string;
  error?: FieldError;
  required?: boolean;
  disabled?: boolean;
  showTime?: boolean;
  format?: string;
}

const FormDatePicker: React.FC<FormDatePickerProps> = ({
  name,
  control,
  label,
  placeholder,
  error,
  required = false,
  disabled = false,
  showTime = false,
  format = 'DD/MM/YYYY',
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
        render={({ field: { onChange, value } }) => (
          <DatePicker
            value={value ? dayjs(value) : null}
            onChange={(date) => onChange(date?.toISOString())}
            placeholder={placeholder}
            disabled={disabled}
            showTime={showTime}
            format={showTime ? `${format} HH:mm` : format}
            className="w-full"
          />
        )}
      />
    </Form.Item>
  );
};

export default FormDatePicker;

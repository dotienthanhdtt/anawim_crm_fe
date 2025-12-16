import React from 'react';
import { Form } from 'antd';
import { Control, Controller, FieldError } from 'react-hook-form';
import { Editor } from '@tinymce/tinymce-react';

interface FormRichTextProps {
  name: string;
  control: Control<any>;
  label: string;
  error?: FieldError;
  required?: boolean;
  disabled?: boolean;
  height?: number;
}

const FormRichText: React.FC<FormRichTextProps> = ({
  name,
  control,
  label,
  error,
  required = false,
  disabled = false,
  height = 300,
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
          <Editor
            apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
            value={value}
            onEditorChange={onChange}
            disabled={disabled}
            init={{
              height,
              menubar: false,
              plugins: ['lists', 'link', 'table', 'code'],
              toolbar:
                'undo redo | bold italic | alignleft aligncenter alignright | bullist numlist | link | code',
            }}
          />
        )}
      />
    </Form.Item>
  );
};

export default FormRichText;

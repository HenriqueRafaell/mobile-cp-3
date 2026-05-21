export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'multiline'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'date';

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export interface FormConfig {
  title: string;
  fields: FormField[];
}

export type FieldValue = string | string[] | boolean | Date | null;

export type FormValues = Record<string, FieldValue>;

export interface ValidationError {
  fieldId: string;
  message: string;
}

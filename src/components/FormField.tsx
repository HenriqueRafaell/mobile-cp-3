import React from 'react';
import { FormField as FormFieldType, FieldValue } from '../types/form';
import { TextField } from './fields/TextField';
import { SelectField } from './fields/SelectField';
import { RadioField } from './fields/RadioField';
import { CheckboxField } from './fields/CheckboxField';
import { SwitchField } from './fields/SwitchField';
import { DateField } from './fields/DateField';

interface Props {
  field: FormFieldType;
  value: FieldValue;
  onChange: (id: string, value: FieldValue) => void;
  error?: string;
}

export function FormField({ field, value, onChange, error }: Props) {
  const { id, label, type, placeholder, options } = field;

  switch (type) {
    case 'text':
    case 'email':
    case 'password':
    case 'number':
    case 'multiline':
      return (
        <TextField
          label={label}
          value={(value as string) ?? ''}
          onChange={(v) => onChange(id, v)}
          placeholder={placeholder}
          type={type}
          error={error}
        />
      );

    case 'select':
      return (
        <SelectField
          label={label}
          value={(value as string) ?? ''}
          onChange={(v) => onChange(id, v)}
          options={options ?? []}
          error={error}
        />
      );

    case 'radio':
      return (
        <RadioField
          label={label}
          value={(value as string) ?? ''}
          onChange={(v) => onChange(id, v)}
          options={options ?? []}
          error={error}
        />
      );

    case 'checkbox':
      return (
        <CheckboxField
          label={label}
          value={(value as string[]) ?? []}
          onChange={(v) => onChange(id, v)}
          options={options ?? []}
          error={error}
        />
      );

    case 'switch':
      return (
        <SwitchField
          label={label}
          value={(value as boolean) ?? false}
          onChange={(v) => onChange(id, v)}
        />
      );

    case 'date':
      return (
        <DateField
          label={label}
          value={(value as Date | null) ?? null}
          onChange={(v) => onChange(id, v)}
          error={error}
        />
      );

    default:
      return null;
  }
}

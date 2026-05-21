import { FormField, FormValues, ValidationError, FieldValue } from '../types/form';

export function validateForm(fields: FormField[], values: FormValues): ValidationError[] {
  const errors: ValidationError[] = [];

  for (const field of fields) {
    const value: FieldValue = values[field.id];

    if (field.required) {
      if (field.type === 'checkbox') {
        const arr = value as string[];
        if (!arr || arr.length === 0) {
          errors.push({ fieldId: field.id, message: `${field.label} é obrigatório` });
        }
      } else if (field.type === 'switch') {
        // switch is optional by nature
      } else if (field.type === 'date') {
        if (!value) {
          errors.push({ fieldId: field.id, message: `${field.label} é obrigatório` });
        }
      } else if (!value || (value as string).trim() === '') {
        errors.push({ fieldId: field.id, message: `${field.label} é obrigatório` });
      }
    }

    if (field.type === 'email' && value && (value as string).trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value as string)) {
        errors.push({ fieldId: field.id, message: 'Informe um e-mail válido' });
      }
    }

    if (field.type === 'password' && value && (value as string).trim() !== '') {
      if ((value as string).length < 6) {
        errors.push({ fieldId: field.id, message: 'A senha deve ter pelo menos 6 caracteres' });
      }
    }

    if (field.type === 'number' && value && (value as string).trim() !== '') {
      const num = Number(value);
      if (isNaN(num) || num < 0) {
        errors.push({ fieldId: field.id, message: 'Informe um número válido' });
      }
    }
  }

  return errors;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('pt-BR');
}

export function formatFieldValue(value: FieldValue): string {
  if (value === null || value === undefined) return '-';
  if (value instanceof Date) return formatDate(value);
  if (Array.isArray(value)) return value.length > 0 ? value.join(', ') : '-';
  if (typeof value === 'boolean') return value ? 'Sim' : 'Não';
  return String(value).trim() || '-';
}

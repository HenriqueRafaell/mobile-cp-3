import { useState, useEffect, useCallback, useMemo } from 'react';
import { FormConfig, FormValues, ValidationError, FieldValue } from '../types/form';
import { validateForm } from '../utils/validators';
import { saveFormData, loadFormData, clearFormData } from '../services/storageService';

export function useForm(config: FormConfig) {
  const dateFieldIds = useMemo(
    () => config.fields.filter((f) => f.type === 'date').map((f) => f.id),
    [config.fields]
  );

  const initialValues = useMemo<FormValues>(() => {
    return config.fields.reduce<FormValues>((acc, field) => {
      if (field.type === 'checkbox') acc[field.id] = [];
      else if (field.type === 'switch') acc[field.id] = false;
      else if (field.type === 'date') acc[field.id] = null;
      else acc[field.id] = '';
      return acc;
    }, {});
  }, [config.fields]);

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadFormData(dateFieldIds).then((saved) => {
      if (saved) setValues(saved);
      setIsLoaded(true);
    });
  }, [dateFieldIds]);

  const setValue = useCallback((id: string, value: FieldValue) => {
    setValues((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => prev.filter((e) => e.fieldId !== id));
  }, []);

  const validate = useCallback((): boolean => {
    const errs = validateForm(config.fields, values);
    setErrors(errs);
    return errs.length === 0;
  }, [config.fields, values]);

  const submit = useCallback(async (): Promise<boolean> => {
    if (!validate()) return false;
    await saveFormData(values);
    return true;
  }, [validate, values]);

  const clear = useCallback(async () => {
    await clearFormData();
    setValues(initialValues);
    setErrors([]);
  }, [initialValues]);

  const getError = useCallback(
    (id: string): string | undefined => errors.find((e) => e.fieldId === id)?.message,
    [errors]
  );

  return { values, errors, isLoaded, setValue, submit, clear, getError };
}

import AsyncStorage from '@react-native-async-storage/async-storage';
import { FormValues, FieldValue } from '../types/form';

const STORAGE_KEY = '@cp3_form_data';

type SerializedValues = Record<string, FieldValue | string>;

export async function saveFormData(data: FormValues): Promise<void> {
  const serialized: SerializedValues = {};
  for (const key of Object.keys(data)) {
    const val = data[key];
    if (val instanceof Date) {
      serialized[key] = val.toISOString();
    } else {
      serialized[key] = val;
    }
  }
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
}

export async function loadFormData(dateFieldIds: string[]): Promise<FormValues | null> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  const parsed = JSON.parse(raw) as SerializedValues;
  const result: FormValues = {};
  for (const key of Object.keys(parsed)) {
    if (dateFieldIds.includes(key) && typeof parsed[key] === 'string') {
      result[key] = new Date(parsed[key] as string);
    } else {
      result[key] = parsed[key] as FieldValue;
    }
  }
  return result;
}

export async function clearFormData(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}

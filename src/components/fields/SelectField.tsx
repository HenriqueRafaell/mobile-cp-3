import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  error?: string;
}

export function SelectField({ label, value, onChange, options, error }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.pickerWrapper, error ? styles.pickerError : null]}>
        <Picker
          selectedValue={value}
          onValueChange={(itemValue) => onChange(itemValue as string)}
          style={styles.picker}
          dropdownIconColor="#555"
        >
          <Picker.Item label="Selecione uma opção..." value="" color="#aaa" />
          {options.map((opt) => (
            <Picker.Item key={opt} label={opt} value={opt} />
          ))}
        </Picker>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fafafa',
    overflow: 'hidden',
    ...(Platform.OS === 'android' ? {} : { paddingHorizontal: 4 }),
  },
  pickerError: {
    borderColor: '#e53935',
  },
  picker: {
    height: Platform.OS === 'ios' ? 180 : 50,
    color: '#222',
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#e53935',
  },
});

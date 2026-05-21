import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  error?: string;
}

export function RadioField({ label, value, onChange, options, error }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt}
          style={styles.row}
          onPress={() => onChange(opt)}
          activeOpacity={0.7}
        >
          <View style={[styles.radio, value === opt && styles.radioSelected]}>
            {value === opt && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.optionLabel}>{opt}</Text>
        </TouchableOpacity>
      ))}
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
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#bbb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioSelected: {
    borderColor: '#1565C0',
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#1565C0',
  },
  optionLabel: {
    fontSize: 15,
    color: '#333',
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#e53935',
  },
});

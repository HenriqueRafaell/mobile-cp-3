import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  options: string[];
  error?: string;
}

export function CheckboxField({ label, value, onChange, options, error }: Props) {
  const toggle = (opt: string) => {
    if (value.includes(opt)) {
      onChange(value.filter((v) => v !== opt));
    } else {
      onChange([...value, opt]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {options.map((opt) => {
        const checked = value.includes(opt);
        return (
          <TouchableOpacity
            key={opt}
            style={styles.row}
            onPress={() => toggle(opt)}
            activeOpacity={0.7}
          >
            <View style={[styles.box, checked && styles.boxChecked]}>
              {checked && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.optionLabel}>{opt}</Text>
          </TouchableOpacity>
        );
      })}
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
    paddingVertical: 7,
    paddingHorizontal: 4,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#bbb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: '#fafafa',
  },
  boxChecked: {
    borderColor: '#1565C0',
    backgroundColor: '#1565C0',
  },
  checkmark: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 16,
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

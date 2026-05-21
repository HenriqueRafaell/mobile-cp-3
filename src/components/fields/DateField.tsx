import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, TextInput } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { formatDate } from '../../utils/validators';

interface Props {
  label: string;
  value: Date | null;
  onChange: (value: Date) => void;
  error?: string;
}

export function DateField({ label, value, onChange, error }: Props) {
  const [showPicker, setShowPicker] = useState(false);
  const [webText, setWebText] = useState(
    value ? value.toISOString().split('T')[0] : ''
  );

  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          style={[styles.button, error ? styles.buttonError : null]}
          value={webText}
          onChangeText={(text) => {
            setWebText(text);
            const parsed = new Date(text);
            if (!isNaN(parsed.getTime())) {
              onChange(parsed);
            }
          }}
          placeholder="AAAA-MM-DD"
          placeholderTextColor="#aaa"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
    );
  }

  const handleChange = (_event: DateTimePickerEvent, selected?: Date) => {
    setShowPicker(Platform.OS === 'ios');
    if (selected) onChange(selected);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={[styles.button, error ? styles.buttonError : null]}
        onPress={() => setShowPicker(true)}
        activeOpacity={0.8}
      >
        <Text style={value ? styles.dateText : styles.placeholder}>
          {value ? formatDate(value) : 'Selecione uma data'}
        </Text>
        <Text style={styles.icon}>📅</Text>
      </TouchableOpacity>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {showPicker && (
        <DateTimePicker
          value={value ?? new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          maximumDate={new Date()}
        />
      )}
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
  button: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fafafa',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonError: {
    borderColor: '#e53935',
  },
  dateText: {
    fontSize: 15,
    color: '#222',
  },
  placeholder: {
    fontSize: 15,
    color: '#aaa',
  },
  icon: {
    fontSize: 16,
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#e53935',
  },
});

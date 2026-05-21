import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type: 'text' | 'email' | 'password' | 'number' | 'multiline';
  error?: string;
}

export function TextField({ label, value, onChange, placeholder, type, error }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, type === 'multiline' && styles.multiline, error ? styles.inputError : null]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        secureTextEntry={type === 'password'}
        keyboardType={
          type === 'email' ? 'email-address' : type === 'number' ? 'numeric' : 'default'
        }
        multiline={type === 'multiline'}
        numberOfLines={type === 'multiline' ? 4 : 1}
        autoCapitalize={type === 'email' ? 'none' : 'sentences'}
        textAlignVertical={type === 'multiline' ? 'top' : 'center'}
      />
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
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#222',
    backgroundColor: '#fafafa',
  },
  multiline: {
    height: 100,
    paddingTop: 10,
  },
  inputError: {
    borderColor: '#e53935',
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#e53935',
  },
});

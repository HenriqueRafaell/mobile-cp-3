import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { FormConfig, FormValues } from '../types/form';
import { formatFieldValue } from '../utils/validators';

interface Props {
  config: FormConfig;
  values: FormValues;
  onBack: () => void;
}

export function ResultScreen({ config, values, onBack }: Props) {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Dados Enviados</Text>
        <Text style={styles.subtitle}>Formulário preenchido com sucesso!</Text>
      </View>

      <View style={styles.card}>
        {config.fields.map((field, index) => (
          <View
            key={field.id}
            style={[styles.row, index < config.fields.length - 1 && styles.rowBorder]}
          >
            <Text style={styles.fieldLabel}>{field.label}</Text>
            <Text style={styles.fieldValue}>
              {field.type === 'password'
                ? '••••••'
                : formatFieldValue(values[field.id] ?? null)}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.btnBack} onPress={onBack} activeOpacity={0.85}>
        <Text style={styles.btnBackText}>Voltar ao Formulário</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2e7d32',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 24,
  },
  row: {
    paddingVertical: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
  },
  btnBack: {
    backgroundColor: '#1565C0',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  btnBackText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

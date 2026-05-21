import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { FormConfig, FormValues, FieldValue } from '../types/form';
import { FormField } from '../components/FormField';
import { useForm } from '../hooks/useForm';

interface Props {
  config: FormConfig;
  onSubmit: (values: FormValues) => void;
}

export function FormScreen({ config, onSubmit }: Props) {
  const { values, isLoaded, setValue, submit, clear, getError } = useForm(config);

  const handleSubmit = async () => {
    const ok = await submit();
    if (ok) {
      onSubmit(values);
    }
  };

  const handleClear = () => {
    Alert.alert(
      'Limpar dados',
      'Tem certeza que deseja limpar todos os campos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Limpar', style: 'destructive', onPress: () => clear() },
      ]
    );
  };

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1565C0" />
        <Text style={styles.loadingText}>Carregando dados...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>{config.title}</Text>
        <Text style={styles.subtitle}>Preencha todos os campos obrigatórios</Text>
      </View>

      <View style={styles.form}>
        {config.fields.map((field) => (
          <FormField
            key={field.id}
            field={field}
            value={values[field.id] as FieldValue}
            onChange={(id, val) => setValue(id, val)}
            error={getError(field.id)}
          />
        ))}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnSubmit} onPress={handleSubmit} activeOpacity={0.85}>
          <Text style={styles.btnSubmitText}>Enviar Formulário</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnClear} onPress={handleClear} activeOpacity={0.85}>
          <Text style={styles.btnClearText}>Limpar Dados</Text>
        </TouchableOpacity>
      </View>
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
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 15,
    color: '#666',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1565C0',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20,
  },
  actions: {
    gap: 12,
  },
  btnSubmit: {
    backgroundColor: '#1565C0',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  btnSubmitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  btnClear: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e53935',
  },
  btnClearText: {
    color: '#e53935',
    fontSize: 15,
    fontWeight: '600',
  },
});

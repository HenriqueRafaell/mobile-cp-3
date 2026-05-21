import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { FormScreen } from './src/screens/FormScreen';
import { ResultScreen } from './src/screens/ResultScreen';
import { FormValues } from './src/types/form';
import formConfig from './src/data/formConfig.json';
import { FormConfig } from './src/types/form';

const config = formConfig as FormConfig;

type Screen = 'form' | 'result';

export default function App() {
  const [screen, setScreen] = useState<Screen>('form');
  const [submittedValues, setSubmittedValues] = useState<FormValues>({});

  const handleSubmit = (values: FormValues) => {
    setSubmittedValues(values);
    setScreen('result');
  };

  const handleBack = () => {
    setScreen('form');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f4f8" />
      {screen === 'form' ? (
        <FormScreen config={config} onSubmit={handleSubmit} />
      ) : (
        <ResultScreen config={config} values={submittedValues} onBack={handleBack} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
});

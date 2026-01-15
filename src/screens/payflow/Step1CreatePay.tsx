import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { usePayFlow } from '../../contexts/PayFlowContext';
import Input from '@/components/Input';
import Button from '@/components/Button';
import ArrowRight from 'react-native-vector-icons/Feather';

const Step1CreatePay = () => {
  const { payData, updatePayData, nextStep } = usePayFlow();

  const [payName, setPayName] = useState(payData.payName || '');
  const [payDescription, setPayDescription] = useState(
    payData.payDescription || '',
  );
  const [errors, setErrors] = useState<{
    payName?: string;
    payDescription?: string;
  }>({});

  const handleNext = () => {
    // Validation
    const newErrors: { payName?: string; payDescription?: string } = {};

    if (!payName.trim()) {
      newErrors.payName = 'El nombre del Pay es requerido';
    }

    if (!payDescription.trim()) {
      newErrors.payDescription = 'La descripción es requerida';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Update context and move to next step
    updatePayData({ payName, payDescription });
    nextStep();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>Información del Pay</Text>
        <Text style={styles.subtitle}>
          Ingresa los datos básicos para crear tu nuevo Pay
        </Text>

        <View style={styles.form}>
          <Input
            placeholder="Nombre del Pay"
            value={payName}
            onChangeText={text => {
              setPayName(text);
              if (errors.payName) {
                setErrors({ ...errors, payName: undefined });
              }
            }}
            error={errors.payName}
            border="square"
          />

          <Input
            placeholder="Descripción"
            value={payDescription}
            onChangeText={text => {
              setPayDescription(text);
              if (errors.payDescription) {
                setErrors({ ...errors, payDescription: undefined });
              }
            }}
            multiline
            numberOfLines={4}
            error={errors.payDescription}
            border="square"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            label="Continuar"
            icon={<ArrowRight size={24} name="arrow-right" color="white" />}
            direction="reverse"
            onPress={handleNext}
            variant="primary"
            border="square"
          />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Step1CreatePay;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 24,
  },
  form: {
    gap: 16,
    flex: 1,
  },
  buttonContainer: {
    paddingVertical: 16,
  },
});

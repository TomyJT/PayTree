import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '@/screens/HomeLayout';
import ScreenWrapper from '@/components/ScreenWrapper';
import Header from '@/components/Header';
import Input from '@/components/Input';
import Button from '@/components/Button';

type AddNewContactRouteProp = RouteProp<AppStackParamList, 'AddNewContact'>;
type AddNewContactNavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'AddNewContact'
>;

const AddNewContact = () => {
  const navigation = useNavigation<AddNewContactNavigationProp>();
  const route = useRoute<AddNewContactRouteProp>();
  const { returnSelectedContacts } = route.params;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
  }>({});

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Formato de teléfono inválido';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    // TODO: Save contact to backend/storage
    console.log('Saving contact:', formData);

    Alert.alert(
      'Contacto guardado',
      `${formData.name} ha sido agregado a tus contactos`,
      [
        {
          text: 'OK',
          onPress: () => {
            // Navigate back to ContactsSelection with the updated selected contacts
            navigation.navigate('ContactsSelection', {
              selectedContacts: returnSelectedContacts,
            });
          },
        },
      ],
    );
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <ScreenWrapper backgroundColor="#fff">
      <Header
        title="Nuevo contacto"
        onPress={() => navigation.goBack()}
        onBack={true}
      />

      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.form}>
          <Text style={styles.title}>Agregar nuevo contacto</Text>
          <Text style={styles.subtitle}>
            Completa los datos del contacto que deseas agregar
          </Text>

          <View style={styles.inputContainer}>
            <Input
              placeholder="Nombre completo *"
              value={formData.name}
              onChangeText={value => updateField('name', value)}
              error={errors.name}
              border="square"
            />

            <Input
              placeholder="Teléfono *"
              value={formData.phone}
              onChangeText={value => updateField('phone', value)}
              keyboardType="phone-pad"
              error={errors.phone}
              border="square"
            />

            <Input
              placeholder="Email (opcional)"
              value={formData.email}
              onChangeText={value => updateField('email', value)}
              keyboardType="email-address"
              error={errors.email}
              border="square"
            />
          </View>

          <Text style={styles.requiredNote}>* Campos obligatorios</Text>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button
          label="Cancelar"
          onPress={() => navigation.goBack()}
          variant="secondary"
          border="square"
        />
        <Button
          label="Guardar contacto"
          onPress={handleSave}
          variant="primary"
          border="square"
        />
      </View>
    </ScreenWrapper>
  );
};

export default AddNewContact;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  form: {
    paddingTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 24,
  },
  inputContainer: {
    gap: 16,
  },
  requiredNote: {
    fontSize: 14,
    color: '#999',
    fontFamily: 'Inter_18pt-Regular',
    marginTop: 16,
    fontStyle: 'italic',
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
});

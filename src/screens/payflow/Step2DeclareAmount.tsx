import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '@/screens/HomeLayout';
import { usePayFlow } from '../../contexts/PayFlowContext';
import Input from '@/components/Input';
import Button from '@/components/Button';
import ArrowRight from 'react-native-vector-icons/Feather';
import UserIcon from 'react-native-vector-icons/Feather';

// Mock contacts - Replace with real data later
const MOCK_CONTACTS = [
  { id: '1', name: 'Norberto Lopez' },
  { id: '2', name: 'Clau Gomez' },
  { id: '3', name: 'Fredy Villegas' },
  { id: '4', name: 'María García' },
  { id: '5', name: 'Juan Pérez' },
];

type Step2NavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'CreatePayFlow'
>;
type Step2RouteProp = RouteProp<AppStackParamList, 'CreatePayFlow'>;

const Step2DeclareAmount = () => {
  const navigation = useNavigation<Step2NavigationProp>();
  const route = useRoute<Step2RouteProp>();
  const { payData, updatePayData, nextStep, previousStep } = usePayFlow();

  const [amount, setAmount] = useState(payData.amount?.toString() || '');
  const [selectedContacts, setSelectedContacts] = useState<string[]>(
    payData.selectedContacts || [],
  );
  const [errors, setErrors] = useState<{ amount?: string }>({});

  // Update selected contacts when returning from ContactsSelection
  useEffect(() => {
    if (route.params?.selectedContacts) {
      setSelectedContacts(route.params.selectedContacts);
    }
  }, [route.params?.selectedContacts]);

  const handleNext = () => {
    // Validation
    const newErrors: { amount?: string } = {};

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Ingresa un monto válido';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Update context and move to next step
    updatePayData({
      amount: parseFloat(amount),
      selectedContacts,
    });
    nextStep();
  };

  const handleSelectContacts = () => {
    navigation.navigate('ContactsSelection', {
      selectedContacts,
    });
  };

  const getSelectedContactNames = () => {
    return MOCK_CONTACTS.filter(contact =>
      selectedContacts.includes(contact.id),
    )
      .map(contact => contact.name)
      .join(', ');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monto y Participantes</Text>
      <Text style={styles.subtitle}>
        Declara el monto a enviar y selecciona los contactos
      </Text>

      <View style={styles.form}>
        <Input
          placeholder="Monto a enviar"
          value={amount}
          onChangeText={text => {
            setAmount(text);
            if (errors.amount) {
              setErrors({ ...errors, amount: undefined });
            }
          }}
          keyboardType="numeric"
          error={errors.amount}
          border="square"
          icon={<Text style={styles.currency}>ARS</Text>}
        />

        <TouchableOpacity
          style={styles.contactSelector}
          onPress={handleSelectContacts}
        >
          <UserIcon name="users" size={20} color="#003D82" />
          <Text style={styles.contactSelectorText}>
            {selectedContacts.length > 0
              ? `${selectedContacts.length} contacto(s) seleccionado(s)`
              : 'Seleccionar contactos'}
          </Text>
          <ArrowRight name="chevron-right" size={20} color="#666" />
        </TouchableOpacity>

        {selectedContacts.length > 0 && (
          <View style={styles.selectedContactsContainer}>
            <Text style={styles.selectedContactsLabel}>
              Contactos seleccionados:
            </Text>
            <Text style={styles.selectedContactsText}>
              {getSelectedContactNames()}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <Button
          label="Atrás"
          onPress={previousStep}
          variant="secondary"
          border="square"
        />
        <Button
          label="Continuar"
          direction="reverse"
          onPress={handleNext}
          variant="primary"
          border="square"
        />
      </View>
    </View>
  );
};

export default Step2DeclareAmount;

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
  currency: {
    fontSize: 18,
    fontWeight: '600',
    color: '#003D82',
  },
  contactSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    gap: 12,
  },
  contactSelectorText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    fontFamily: 'Inter_18pt-Regular',
  },
  selectedContactsContainer: {
    padding: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  selectedContactsLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: '#666',
  },
  selectedContactsText: {
    fontSize: 14,
    color: '#333',
  },
  buttonContainer: {
    paddingVertical: 16,
    gap: 12,
  },
});

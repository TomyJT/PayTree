import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '@/screens/HomeLayout';
import ScreenWrapper from '@/components/ScreenWrapper';
import Header from '@/components/Header';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { usePayFlow } from '../../contexts/PayFlowContext';

// Mock contacts - Replace with real data later
const MOCK_CONTACTS = [
  {
    id: '1',
    name: 'Norberto Lopez',
    phone: '+54 9 11 1234-5678',
    bank: 'Banco Galicia',
    cbu: '0070608090000403801302',
    alias: 'NORBERTO.LOPEZ',
  },
  {
    id: '2',
    name: 'Clau Gomez',
    phone: '+54 9 11 2345-6789',
    bank: 'Banco Santander',
    cbu: '0720608090000403801303',
    alias: 'CLAU.GOMEZ',
  },
  {
    id: '3',
    name: 'Fredy Villegas',
    phone: '+54 9 11 3456-7890',
    bank: 'Banco Nación',
    cbu: '0110608090000403801304',
    alias: 'FREDY.VILLEGAS',
  },
  {
    id: '4',
    name: 'María García',
    phone: '+54 9 11 4567-8901',
    bank: 'Banco BBVA',
    cbu: '0170608090000403801305',
    alias: 'MARIA.GARCIA',
  },
  {
    id: '5',
    name: 'Juan Pérez',
    phone: '+54 9 11 5678-9012',
    bank: 'Banco Macro',
    cbu: '0280608090000403801306',
    alias: 'JUAN.PEREZ',
  },
];

type ContactAmountRouteProp = RouteProp<AppStackParamList, 'ContactAmount'>;
type ContactAmountNavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'ContactAmount'
>;

const ContactAmount = () => {
  const navigation = useNavigation<ContactAmountNavigationProp>();
  const route = useRoute<ContactAmountRouteProp>();
  const { contactId, selectedContacts } = route.params;
  const { payData, updateContactAmount } = usePayFlow();

  const contact = MOCK_CONTACTS.find(c => c.id === contactId);
  const existingAmount = payData.contactAmounts?.[contactId];

  const [amount, setAmount] = useState(existingAmount?.toString() || '');
  const [error, setError] = useState<string>();

  const handleSave = () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError('Ingresa un monto válido');
      return;
    }

    updateContactAmount(contactId, parseFloat(amount));
    navigation.navigate('ContactsSelection', { selectedContacts });
  };

  if (!contact) {
    return (
      <ScreenWrapper backgroundColor="#fff">
        <Text>Contacto no encontrado</Text>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper backgroundColor="#fff">
      <Header
        title="Contacto seleccionado"
        onPress={() => navigation.goBack()}
        onBack={true}
      />

      <ScrollView style={styles.container}>
        <View style={styles.contactCard}>
          <Text style={styles.contactName}>{contact.name}</Text>
          <View style={styles.contactDetails}>
            <Text style={styles.detailLabel}>Banco</Text>
            <Text style={styles.detailValue}>{contact.bank}</Text>
          </View>
          {contact.cbu && (
            <View style={styles.contactDetails}>
              <Text style={styles.detailLabel}>CBU</Text>
              <Text style={styles.detailValue}>{contact.cbu}</Text>
            </View>
          )}
          {contact.alias && (
            <View style={styles.contactDetails}>
              <Text style={styles.detailLabel}>ALIAS</Text>
              <Text style={styles.detailValue}>{contact.alias}</Text>
            </View>
          )}
        </View>

        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>Monto a cobrar del proyecto</Text>
          <Input
            placeholder="Escribe"
            value={amount}
            onChangeText={text => {
              setAmount(text);
              if (error) setError(undefined);
            }}
            keyboardType="numeric"
            error={error}
            border="square"
            icon={<Text style={styles.currency}>ARS</Text>}
          />
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button
          label="Guardar"
          onPress={handleSave}
          variant="primary"
          border="square"
        />
      </View>
    </ScreenWrapper>
  );
};

export default ContactAmount;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contactCard: {
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
    marginBottom: 24,
  },
  contactName: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    color: '#333',
    marginBottom: 16,
  },
  contactDetails: {
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'Inter_18pt-Regular',
  },
  amountSection: {
    gap: 12,
  },
  amountLabel: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Inter_18pt-Regular',
    color: '#333',
  },
  currency: {
    fontSize: 18,
    fontWeight: '600',
    color: '#003D82',
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
});

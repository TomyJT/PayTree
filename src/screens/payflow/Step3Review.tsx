import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { usePayFlow } from '../../contexts/PayFlowContext';
import Button from '@/components/Button';
import ArrowLeft from 'react-native-vector-icons/Feather';
import CheckIcon from 'react-native-vector-icons/Feather';
import { showInfo } from '@/components/ToastProvider';

// Mock contacts for display - Replace with real data later
const MOCK_CONTACTS = [
  { id: '1', name: 'Norberto Lopez' },
  { id: '2', name: 'Clau Gomez' },
  { id: '3', name: 'Fredy Villegas' },
  { id: '4', name: 'María García' },
  { id: '5', name: 'Juan Pérez' },
];

const Step3Review = () => {
  const { payData, previousStep, resetFlow } = usePayFlow();

  const getSelectedContactNames = () => {
    return MOCK_CONTACTS.filter(contact =>
      payData.selectedContacts?.includes(contact.id),
    ).map(contact => contact.name);
  };

  const handleConfirm = () => {
    // Here you would submit the data to your backend
    console.log('Pay created with data:', payData);

    // Show success message or navigate to confirmation screen
    showInfo('Pay creado exitosamente!');

    // Reset the flow
    resetFlow();

    // Navigate back to home (you'll need to implement navigation)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Revisar Información</Text>
      <Text style={styles.subtitle}>
        Verifica que todos los datos sean correctos antes de confirmar
      </Text>

      <ScrollView
        style={styles.reviewContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Pay Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información del Pay</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Nombre:</Text>
            <Text style={styles.value}>{payData.payName || '-'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Descripción:</Text>
            <Text style={styles.value}>{payData.payDescription || '-'}</Text>
          </View>
        </View>

        {/* Amount */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monto</Text>
          <View style={styles.amountContainer}>
            <Text style={styles.currency}>ARS</Text>
            <Text style={styles.amount}>
              {payData.amount?.toLocaleString('es-AR') || '0'}
            </Text>
          </View>
        </View>

        {/* Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Participantes</Text>
          {getSelectedContactNames().length > 0 ? (
            getSelectedContactNames().map((name, index) => (
              <View key={index} style={styles.contactItem}>
                <View style={styles.contactBullet} />
                <Text style={styles.contactName}>{name}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noContacts}>
              No hay contactos seleccionados
            </Text>
          )}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button
          label="Atrás"
          icon={<ArrowLeft size={24} name="arrow-left" color="#003D82" />}
          onPress={previousStep}
          variant="secondary"
          border="square"
        />
        <Button
          label="Confirmar y Crear"
          icon={<CheckIcon size={24} name="check" color="white" />}
          direction="reverse"
          onPress={handleConfirm}
          variant="primary"
          border="square"
        />
      </View>
    </View>
  );
};

export default Step3Review;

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
  reviewContainer: {
    flex: 1,
  },
  section: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 12,
    color: '#003D82',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    width: 120,
  },
  value: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    fontFamily: 'Inter_18pt-Regular',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  currency: {
    fontSize: 20,
    fontWeight: '600',
    color: '#003D82',
  },
  amount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#003D82',
    fontFamily: 'Inter_18pt-Regular',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  contactBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#003D82',
  },
  contactName: {
    fontSize: 16,
    color: '#333',
    fontFamily: 'Inter_18pt-Regular',
  },
  noContacts: {
    fontSize: 16,
    color: '#999',
    fontStyle: 'italic',
  },
  buttonContainer: {
    paddingVertical: 16,
    gap: 12,
  },
});

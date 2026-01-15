import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '@/screens/HomeLayout';
import ScreenWrapper from '@/components/ScreenWrapper';
import Header from '@/components/Header';
import Button from '@/components/Button';
import Input from '@/components/Input';
import SearchIcon from 'react-native-vector-icons/Feather';
import CheckCircle from 'react-native-vector-icons/Feather';
import PlusIcon from 'react-native-vector-icons/Feather';
import { usePayFlow } from '../../contexts/PayFlowContext';
import Arrow from 'react-native-vector-icons/Feather';
import LeafIcon from '../../assets/LeafIcon.svg';

// Mock contacts - Replace with real data later
const MOCK_CONTACTS = [
  { id: '1', name: 'Norberto Lopez', phone: '+54 9 11 1234-5678' },
  { id: '2', name: 'Clau Gomez', phone: '+54 9 11 2345-6789' },
  { id: '3', name: 'Fredy Villegas', phone: '+54 9 11 3456-7890' },
  { id: '4', name: 'María García', phone: '+54 9 11 4567-8901' },
  { id: '5', name: 'Juan Pérez', phone: '+54 9 11 5678-9012' },
];

type ContactsSelectionRouteProp = RouteProp<
  AppStackParamList,
  'ContactsSelection'
>;
type ContactsSelectionNavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'ContactsSelection'
>;

const ContactsSelection = () => {
  const navigation = useNavigation<ContactsSelectionNavigationProp>();
  const route = useRoute<ContactsSelectionRouteProp>();
  const { payData } = usePayFlow();

  const [searchQuery, setSearchQuery] = useState('');

  // Get list of selected contacts (those with amounts)
  const selectedContactIds = Object.keys(payData.contactAmounts || {}).filter(
    id => (payData.contactAmounts?.[id] || 0) > 0,
  );

  // Filter contacts: exclude selected ones and apply search
  const allContacts = MOCK_CONTACTS.filter(
    contact =>
      !selectedContactIds.includes(contact.id) &&
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Calculate total sum of all selected contacts
  const totalAmount = selectedContactIds.reduce((sum, contactId) => {
    return sum + (payData.contactAmounts?.[contactId] || 0);
  }, 0);

  const handleContactPress = (contactId: string) => {
    // Always navigate to amount screen
    navigation.navigate('ContactAmount', {
      contactId,
      selectedContacts: selectedContactIds,
    });
  };

  const handleConfirm = () => {
    navigation.navigate('CreatePayFlow', {
      selectedContacts: selectedContactIds,
    });
  };

  const handleAddNewContact = () => {
    navigation.navigate('AddNewContact', {
      returnSelectedContacts: selectedContactIds,
    });
  };

  return (
    <ScreenWrapper backgroundColor="#fff">
      <Header
        title="Contactos"
        onPress={() => navigation.goBack()}
        onBack={true}
      />

      <View style={styles.container}>
        {/* Total Amount */}
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Saldo total</Text>
          <Input
            placeholder="0"
            value={totalAmount.toLocaleString('es-AR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
            onChangeText={() => {}}
            editable={false}
            border="square"
            icon={<Text style={styles.currency}>ARS</Text>}
            style={styles.totalInput}
          />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <SearchIcon name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Agregar"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
        </View>

        {/* Add New Contact Button */}
        <TouchableOpacity
          style={styles.addContactButton}
          onPress={handleAddNewContact}
        >
          <PlusIcon name="plus-circle" size={24} color="#003D82" />
          <Text style={styles.addContactText}>Crear nuevo</Text>
        </TouchableOpacity>

        {/* Selected Contacts Section */}
        {selectedContactIds.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Seleccionados hasta ahora</Text>
            {selectedContactIds.map(contactId => {
              const contact = MOCK_CONTACTS.find(c => c.id === contactId);
              if (!contact) return null;
              const amount = payData.contactAmounts?.[contactId];

              return (
                <TouchableOpacity
                  key={contactId}
                  style={styles.contactItem}
                  onPress={() => handleContactPress(contactId)}
                >
                  <View style={styles.contactInfo}>
                    <View style={styles.avatar}>
                      <LeafIcon width={32} height={32} />
                    </View>
                    <View style={styles.contactDetails}>
                      <Text style={styles.contactName}>{contact.name}</Text>
                      {amount && (
                        <Text style={styles.contactAmount}>
                          ARS ${amount.toFixed(2)}
                        </Text>
                      )}
                    </View>
                  </View>
                  <View style={styles.arrowContainer}>
                    <Arrow size={32} name="arrow-down" color="#FF9800" />
                  </View>
                </TouchableOpacity>
              );
            })}
          </>
        )}

        {/* All Contacts Section */}
        <Text style={styles.sectionTitle}>Todos los contactos</Text>
        <FlatList
          data={allContacts}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity
                style={styles.contactItem}
                onPress={() => handleContactPress(item.id)}
              >
                <View style={styles.contactInfo}>
                  <View style={styles.avatar}>
                    <LeafIcon width={32} height={32} />
                  </View>
                  <View style={styles.contactDetails}>
                    <Text style={styles.contactName}>{item.name}</Text>
                  </View>
                </View>
                <View style={styles.arrowContainer}>
                  <Arrow size={32} name={'arrow-up'} color={'#003D82'} />
                </View>
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No se encontraron contactos</Text>
            </View>
          }
        />

        {/* Confirm Button */}
        <View style={styles.buttonContainer}>
          <Button
            key={`confirm-${selectedContactIds.length}`}
            label={`Guardar`}
            onPress={handleConfirm}
            variant="primary"
            border="square"
            disabled={selectedContactIds.length === 0}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default ContactsSelection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  totalContainer: {
    marginTop: 16,
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter_18pt-Regular',
    color: '#666',
    marginBottom: 8,
  },
  totalInput: {
    color: '#333',
    fontWeight: '700',
    fontSize: 18,
  },
  currency: {
    fontSize: 18,
    fontWeight: '600',
    color: '#003D82',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_18pt-Regular',
    color: '#333',
  },
  addContactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    marginTop: 16,
  },
  addContactText: {
    fontSize: 16,
    color: '#003D82',
    fontWeight: '600',
    fontFamily: 'Inter_18pt-Regular',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter_18pt-Regular',
    color: '#666',
    marginTop: 24,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listContainer: {
    paddingBottom: 100,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
  },
  avatarTextSelected: {
    color: '#fff',
  },
  contactDetails: {
    flex: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    color: '#333',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    fontFamily: 'Inter_18pt-Regular',
    color: '#666',
  },
  contactAmount: {
    fontSize: 14,
    fontFamily: 'Inter_18pt-Regular',
    color: '#003D82',
    fontWeight: '600',
    marginTop: 4,
  },
  arrowContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height: 40,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    fontFamily: 'Inter_18pt-Regular',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
});

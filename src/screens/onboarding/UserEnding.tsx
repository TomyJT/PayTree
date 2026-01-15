import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Button from '@/components/Button';
import Header from '@/components/Header';
import ScreenWrapper from '@/components/ScreenWrapper';
import { AppStackParamList } from '../HomeLayout';
import ArrowRight from 'react-native-vector-icons/Feather';
import ChevronRight from 'react-native-vector-icons/Feather';
import colors from '@/utils/colors';
import { useOnboardingStore } from '@/store/useOnboardingStore';
import {
  updateProfilePicture,
  updateUserOnboarding,
  createAccount,
} from '@/api/services';
import { showError } from '@/components/ToastProvider';
import ProfilePictureIcon from '@/assets/ProfilePictureIcon.svg';

const DUMMY_CONTACTS = [
  { id: 1, name: 'Roberto', amount: '$20.000' },
  { id: 2, name: 'Emilia', amount: '$20.000' },
];

export default function UserEnding() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { data, reset } = useOnboardingStore();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      // Upload profile picture if exists
      if (data.profileImage) {
        await updateProfilePicture({ file: data.profileImage });
      }

      // Update user with onboarding data
      if (data.useType) {
        await updateUserOnboarding({
          username: data.userName,
          type: data.useType,
        });
      }

      // Create account with bank info
      if (data.bankInfo) {
        await createAccount({ bankInfo: data.bankInfo });
      }

      // Reset store and navigate to home
      reset();
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      });
    } catch (error) {
      console.error('Error completing onboarding:', error);
      showError('Error al completar el registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper padding={16}>
      <Header onBack title="" onPress={() => navigation.goBack()} />
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>¡Vas muy bien!</Text>
          <Text style={styles.subtitle}>
            Ingresa ahora al editor para crear clientes y proyectos
          </Text>

          <View style={styles.previewCard}>
            <View style={styles.avatarContainer}>
              {data.profileImage ? (
                <Image
                  source={{ uri: data.profileImage }}
                  style={styles.avatarImage}
                />
              ) : (
                <ProfilePictureIcon width={40} height={40} />
              )}
            </View>
            <Text style={styles.userName}>
              Soy {data.userName || 'Usuario'}
            </Text>

            <View style={styles.contactsList}>
              {DUMMY_CONTACTS.map(contact => (
                <View key={contact.id} style={styles.contactItem}>
                  <View style={styles.contactLeft}>
                    <View style={styles.contactDot} />
                    <View>
                      <Text style={styles.contactName}>{contact.name}</Text>
                      <Text style={styles.contactAmount}>{contact.amount}</Text>
                    </View>
                  </View>
                  <ChevronRight name="chevron-right" size={20} color="#999" />
                </View>
              ))}
            </View>
          </View>
        </View>

        <Button
          label="Comenzar a crear trees"
          onPress={handleSubmit}
          variant="primary"
          style={styles.button}
          icon={<ArrowRight size={24} name="arrow-right" color="white" />}
          direction="reverse"
          disabled={loading}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    marginBottom: 16,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#999999',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
    textAlign: 'center',
    lineHeight: 24,
    width: '80%',
    marginBottom: 32,
  },
  previewCard: {
    width: '100%',
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    backgroundColor: '#E3ECFE',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 12,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 24,
  },
  contactsList: {
    width: '100%',
    gap: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contactDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
  },
  contactAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#999999',
    fontFamily: 'Inter_18pt-Regular',
  },
  button: {
    marginTop: 10,
  },
});

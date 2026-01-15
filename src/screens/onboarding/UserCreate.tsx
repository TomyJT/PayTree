import React, { useState, useCallback } from 'react';
import { View, Text, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { registerUser } from '@/api/registerUser';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Header from '@/components/Header';
import ScreenWrapper from '@/components/ScreenWrapper';
import ArrowRight from 'react-native-vector-icons/Feather';
import LeafIcon from '@/assets/LeafIcon';
import colors from '@/utils/colors';
import { AppStackParamList } from '../HomeLayout';
import { useOnboardingStore } from '@/store/useOnboardingStore';

export default function UserCreate() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const { setUserName: setStoreUserName, reset } = useOnboardingStore();

  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  // Reset onboarding store when entering the flow
  useFocusEffect(
    useCallback(() => {
      reset();
    }, [reset]),
  );

  const userNameRegex = /^[a-zA-Z0-9_-]+$/;

  const onSubmit = async () => {
    try {
      setErr('');

      if (!userName || userName.trim() === '') {
        setErr('El nombre de usuario es requerido.');
        return;
      }

      if (!userNameRegex.test(userName)) {
        setErr(
          'Nombre de usuario inválido. Solo letras, números, guiones y guiones bajos.',
        );
        return;
      }
      setLoading(true);
    } catch (e: any) {
      console.error(e);
      setErr(e?.message || 'No se pudo registrar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper padding={16}>
      <Header onBack title="" onPress={() => navigation.goBack()} />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} style={{ flex: 1 }}>
        <View
          style={{
            gap: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
            flex: 1,
            marginBottom: 40,
          }}
        >
          <View style={{ width: '100%' }}>
            <Text
              style={{
                fontSize: 42,
                marginBottom: 24,
                fontWeight: '700',
                color: 'black',
                fontFamily: 'Inter_18pt-Regular',
                letterSpacing: -1,
                textAlign: 'left',
              }}
            >
              Elegí tu nombre de usuario
            </Text>
            <Input
              placeholder="username"
              value={userName}
              onChangeText={setUserName}
              keyboardType="default"
              error={err}
              icon={<LeafIcon width={32} height={32} color={colors.primary} />}
              prefix="Pay-tree.com/ "
            />

            {!!err && <Text style={{ color: 'red' }}>{err}</Text>}
          </View>

          <Button
            label="Ingresar"
            onPress={() => {
              setStoreUserName(userName);
              navigation.navigate('UseSelection');
            }}
            variant="primary"
            style={{ marginTop: 10 }}
            icon={<ArrowRight size={24} name="arrow-right" color="white" />}
            direction="reverse"
          />
        </View>
      </TouchableWithoutFeedback>
    </ScreenWrapper>
  );
}

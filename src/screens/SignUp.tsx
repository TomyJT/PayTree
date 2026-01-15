import React, { useState } from 'react';
import { View, Text, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useAuth } from '../../App';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { registerUser } from '@/api/registerUser';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Header from '@/components/Header';
import ScreenWrapper from '@/components/ScreenWrapper';
import UserIcon from 'react-native-vector-icons/Feather';
import EmailIcon from 'react-native-vector-icons/Feather';
import LockIcon from 'react-native-vector-icons/Feather';
import PhoneIcon from 'react-native-vector-icons/Feather';

export default function SignUp() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { setAuthenticated } = useAuth();

  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

  const phoneRegex = /^[0-9]{8,15}$/;

  const normalizeData = (phone: string) => {
    let cleanPhone = phone.replace(/\s+/g, '');
    if (!cleanPhone.startsWith('+54')) {
      cleanPhone = '+54' + cleanPhone.replace(/^0+/, '');
    }

    return { cleanPhone };
  };

  const onSubmit = async () => {
    try {
      setErr('');
      setEmailError('');
      setPhoneError('');
      setPasswordError('');

      if (!emailRegex.test(email)) {
        setEmailError('Email inválido.');
        return;
      }

      if (!passwordRegex.test(password)) {
        setPasswordError('Debe tener 8+ caracteres, 1 mayúscula y 1 número.');
        return;
      }

      if (!phoneRegex.test(phone)) {
        setPhoneError('Número de teléfono inválido.');
        return;
      }

      const { cleanPhone } = normalizeData(phone);

      setLoading(true);

      await registerUser({
        email,
        password,
        phone: cleanPhone,
      });

      setAuthenticated(true);
    } catch (e: any) {
      console.error(e);
      setErr(e?.message || 'No se pudo registrar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <Header onBack title="" onPress={() => navigation.goBack()} />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View
          style={{
            padding: 16,
            gap: 12,
            alignItems: 'center',
            justifyContent: 'flex-end',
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
              Registrate
            </Text>
          </View>
          <Input
            placeholder="Ingresa tu mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            border="rounded"
            error={emailError}
            icon={<EmailIcon size={20} name="mail" color="#000" />}
          />
          <Input
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            border="rounded"
            type="password"
            secureTextEntry
            error={passwordError}
            icon={<LockIcon size={20} name="lock" color="#000" />}
          />
          <Input
            placeholder="11 1234 5678"
            value={phone}
            onChangeText={setPhone}
            keyboardType="number-pad"
            border="rounded"
            error={phoneError}
            icon={<PhoneIcon size={20} name="phone" color="#000" />}
            phoneMode
          />

          {!!err && <Text style={{ color: 'red' }}>{err}</Text>}

          <Button
            label={loading ? 'Registrando...' : 'Registrarme'}
            onPress={onSubmit}
            variant="primary"
            border="rounded"
            style={{ marginTop: 10 }}
          />
        </View>
      </TouchableWithoutFeedback>
    </ScreenWrapper>
  );
}

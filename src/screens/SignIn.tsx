// src/screens/SignIn.tsx
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  Modal,
  ActivityIndicator,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { saveTokens } from '@/api/auth';
import { useAuth } from '../../App';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { login } from '@/api/login';
import Input from '@/components/Input';
import Button from '@/components/Button';
import ArrowRight from 'react-native-vector-icons/Feather';
import colors from '@/utils/colors';
import GoogleIcon from '@/assets/GoogleIcon.svg';
import AppleIcon from '@/assets/AppleIcon.svg';
import Header from '@/components/Header';
import EmailIcon from 'react-native-vector-icons/Feather';
import LockIcon from 'react-native-vector-icons/Feather';

const GOOGLE_LOGIN_URL =
  'https://intercambios.loca.lt/oauth2/authorization/google';
const REDIRECT_CAPTURE = 'http://localhost:3000/oauth2/redirect';

function parseQuery(url: string): Record<string, string> {
  const q = url.split('?')[1] || '';
  return q.split('&').reduce(
    (acc, pair) => {
      const [k, v] = pair.split('=');
      if (k) acc[decodeURIComponent(k)] = decodeURIComponent(v || '');
      return acc;
    },
    {} as Record<string, string>,
  );
}

export default function SignIn() {
  const { setAuthenticated } = useAuth();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showWebView, setShowWebView] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  // Login con usuario/clave
  const onSubmitCredentials = async () => {
    try {
      setErr('');
      setLoading(true);
      await login(email, password);
      setAuthenticated(true);
    } catch (e: any) {
      setErr(e?.message || 'No se pudo iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  // Login con Google
  const finishLogin = async (url: string) => {
    try {
      const params = parseQuery(url);
      const token = params.token || params.jwt || params.accessToken;
      const refreshToken = params.refreshToken || '';
      if (!token) {
        setErr('No se recibió token en el redirect.');
        return;
      }
      setLoading(true);
      await saveTokens(token, refreshToken);
      setShowWebView(false);
      setAuthenticated(true);
    } catch {
      setErr('Error procesando el token.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setShowWebView(true);
  };

  const onShouldStartLoadWithRequest = useCallback(
    (req: any) => {
      const { url } = req;
      if (url.startsWith(REDIRECT_CAPTURE)) {
        finishLogin(url);
        return false;
      }
      return true;
    },
    [finishLogin],
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <Header onBack title="" onPress={() => navigation.goBack()} />
        <View
          style={{
            padding: 16,
            gap: 12,
            alignItems: 'center',
            justifyContent: 'flex-end',
            flex: 1,
          }}
        >
          <View style={{ width: '100%' }}>
            <Text
              style={{
                fontSize: 42,
                marginBottom: 50,
                fontWeight: '700',
                color: 'black',
                fontFamily: 'Inter_18pt-Regular',
                letterSpacing: -1,
                textAlign: 'left',
              }}
            >
              Iniciar sesión
            </Text>
          </View>
          <Input
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            border="square"
            icon={<EmailIcon size={20} name="mail" color="#000" />}
          />
          <Input
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            border="square"
            type="password"
            icon={<LockIcon size={20} name="lock" color="#000" />}
            secureTextEntry
          />

          {!!err && <Text style={{ color: 'red' }}>{err}</Text>}
          <Button
            label={loading ? 'Ingresando...' : 'Ingresar'}
            icon={<ArrowRight size={24} name="arrow-right" color="white" />}
            direction="reverse"
            // onPress={onSubmitCredentials}
            onPress={() => setAuthenticated(true)}
            variant="primary"
            disabled={loading || !email || !password}
            border="square"
          />

          <TouchableOpacity
            style={{ marginTop: 16, width: '75%' }}
            onPress={() => navigation.navigate('RepeatEmail')}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: '500',
                marginTop: 10,
                marginBottom: 20,
                color: 'black',
                textDecorationLine: 'underline',
                textAlign: 'center',
              }}
            >
              Olvidé mi contraseña
            </Text>
          </TouchableOpacity>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: 16,
            }}
          >
            <View
              style={{
                height: 1,
                borderBottomWidth: 1,
                width: '40%',
                borderBottomColor: '#B2B2B2',
              }}
            />
            <Text
              style={{
                padding: 16,
                color: '#B2B2B2',
                fontSize: 18,
                fontFamily: 'Inter_18pt-Regular',
                letterSpacing: -0.5,
              }}
            >
              o utilizá
            </Text>
            <View
              style={{
                height: 1,
                borderBottomWidth: 1,
                width: '40%',
                borderBottomColor: '#B2B2B2',
              }}
            />
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 40 }}>
            <Button
              label={'Google'}
              icon={<GoogleIcon width={20} height={20} />}
              onPress={handleGoogleLogin}
              variant="secondary"
              border="square"
              width={'50%'}
            />
            <Button
              label={'Apple'}
              icon={<AppleIcon width={20} height={20} />}
              onPress={() => navigation.navigate('SignIn')}
              variant="secondary"
              border="square"
              width={'50%'}
            />
          </View>

          {/* Modal con WebView */}
          <Modal
            visible={showWebView}
            animationType="slide"
            onRequestClose={() => setShowWebView(false)}
          >
            <View style={{ flex: 1 }}>
              {loading && (
                <View
                  style={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    zIndex: 10,
                  }}
                >
                  <ActivityIndicator color={colors.primary} />
                </View>
              )}

              <WebView
                source={{ uri: GOOGLE_LOGIN_URL }}
                startInLoadingState
                onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
                onNavigationStateChange={ns => {
                  if (ns.url.startsWith(REDIRECT_CAPTURE)) {
                    finishLogin(ns.url);
                  }
                }}
              />
            </View>
          </Modal>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

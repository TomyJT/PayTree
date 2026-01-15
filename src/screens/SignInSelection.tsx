import React, { useState } from 'react';
import {
  View,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth, type RootStackParamList } from '../../App';
import Button from '@/components/Button';
import MailIcon from 'react-native-vector-icons/Feather';
import AppIcon from '@/assets/BusinessIcon.png';
import LoginIcon from '@/assets/LoginIcon.svg';
import RegisterIcon from '@/assets/RegisterIcon.svg';
import colors from '@/utils/colors';
import LoginBackground from '@/assets/LoginBackground.webp';
import { loginWithGoogle } from '@/api/loginWithGoogle';

export default function SignInSelection() {
  const { setAuthenticated } = useAuth();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const tokens = await loginWithGoogle();
      setAuthenticated(true);
    } catch (e: any) {
      console.error('❌ Error en login con Google:', e?.message || e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ImageBackground
        source={LoginBackground}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.content}>
            {/* <Image source={AppIcon} style={styles.img} /> */}
            <View style={{ width: '100%', marginBottom: 80, }}>
              <Text style={styles.subtitle}>Pay-Tree</Text>
              <Text style={styles.title}>
                Conectá a quien le pagas con a quien le debes
              </Text>
            </View>
            {loading ? (
              <ActivityIndicator
                size="large"
                color={colors.primary}
                style={{ marginBottom: 215 }}
              />
            ) : (
              <>
                <Button
                  label={'Creá tu cuenta'}
                  icon={<RegisterIcon width={24} height={24} />}
                  onPress={() => navigation.navigate('SignUp')}
                  variant="primary"
                  border="square"
                />
                <Button
                  label={'Iniciá sesión'}
                  icon={<LoginIcon width={20} height={20} />}
                  onPress={() => navigation.navigate('SignIn')}
                  variant="secondary"
                  border="square"
                />
              </>
            )}
          </View>
        </View>
      </ImageBackground>
    </TouchableWithoutFeedback>
  );
}

const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  content: {
    padding: 16,
    gap: 12,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 60,
  },
  img: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: 200,
    resizeMode: 'cover',
    marginBottom: 100,
  },
  label: {
    fontSize: 22,
    fontWeight: '600',
    marginVertical: 10,
    color: 'white',
    textDecorationLine: 'underline',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: 'white',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    textAlign: 'left',
    paddingRight: 20,
  },
  subtitle: {
    fontSize: 26,
    fontWeight: '400',
    color: 'white',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    textAlign: 'left',
  },
});

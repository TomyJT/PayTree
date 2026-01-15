import React, { createContext, useContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { clearTokens, getTokens } from '@/api/auth';
import { isAccessTokenExpired, setAutoLogoutCallback } from '@/api/api';
import { resetAllStores } from '@/store/resetAllStores';
import HomeLayout, { AppStackParamList } from '@/screens/HomeLayout';
import { showInfo, ToastProvider } from '@/components/ToastProvider';
import SplashScreen from '@/screens/SplashScreen';
import SignIn from '@/screens/SignIn';
import SignUp from '@/screens/SignUp';
import SignInSelection from '@/screens/SignInSelection';

export type RootStackParamList = {
  SplashScreen: undefined;
  SignInSelection: undefined;
  SignIn: undefined;
  SignUp: undefined;
  LocationRegister: undefined;
  HomeLayout: { screen?: keyof AppStackParamList; params?: object };
  PasswordRecoveryScreen: { email: string };
  RepeatEmail: undefined;
  RepeatPassword: { email: string; code: string };
  VerificationCode: { email: string };
  LocationGuest: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type AuthCtx = {
  authenticated: boolean;
  setAuthenticated: (v: boolean) => void;
};
const AuthContext = createContext<AuthCtx | null>(null);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx)
    throw new Error('useAuth debe usarse dentro de <AuthContext.Provider>');
  return ctx;
};


export default function App() {
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  
  useEffect(() => {
      (async () => {
        try {
          const tokens = await getTokens();
          const accessToken = tokens?.accessToken;
  
          if (!accessToken) {
            setAuthenticated(false);
          } else if (isAccessTokenExpired(accessToken)) {
            console.log(
              '[AUTH] Token expirado al iniciar la app, cerrando sesión',
            );
            await clearTokens();
            resetAllStores();
            setAuthenticated(false);
          } else {
            setAuthenticated(true);
          }
        } catch (e) {
          console.log('[AUTH] Error verificando tokens al iniciar:', e);
          await clearTokens();
          setAuthenticated(false);
        } finally {
          setTimeout(() => {
            setInitialized(true);
          }, 1000);
        }
      })();
  
      setAutoLogoutCallback(() => {
        console.log('[🔒] Sesión finalizada por token vencido');
        clearTokens();
        resetAllStores();
  
        setTimeout(() => {
          setAuthenticated(false);
          showInfo(
            'Sesión expirada',
            'Por seguridad, tu sesión ha finalizado. Por favor iniciá sesión nuevamente.',
          );
        }, 100);
      });
    }, []);

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <AuthContext.Provider
          value={{
            authenticated,
            setAuthenticated,
          }}
        >
          <NavigationContainer
          >
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              {!initialized ? (
                <Stack.Screen name="SplashScreen" component={SplashScreen} />
              ) : !authenticated ? (
                <>
                  <Stack.Screen name="SignInSelection" component={SignInSelection} />
                  <Stack.Screen name="SignIn" component={SignIn} />
                  <Stack.Screen name="SignUp" component={SignUp} />
                  {/* <Stack.Screen
                    name="PasswordRecoveryScreen"
                    component={PasswordRecoveryScreen}
                  />
                  <Stack.Screen name="RepeatEmail" component={RepeatEmail} />
                  <Stack.Screen
                    name="RepeatPassword"
                    component={RepeatPassword}
                  />
                  <Stack.Screen
                    name="VerificationCode"
                    component={VerificationCode}
                  /> */}
                </>
              ) : (
                <Stack.Screen name="HomeLayout" component={HomeLayout} />
              )}
            </Stack.Navigator>
            <ToastProvider />
          </NavigationContainer>
        </AuthContext.Provider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}


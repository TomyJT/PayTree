// HomeLayout.tsx
import React from 'react';
import { Platform, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import colors from '@/utils/colors';
import Home from './Home';
import fonts from '@/utils/fonts';
import HomeIcon from '@/assets/HomeIcon.svg';
import ExchangeIcon from '@/assets/ExchangeIcon.svg';
import PagosDestino from './PagosDestino';
import CreatePayFlow from './CreatePayFlow';
import ContactsSelection from './payflow/ContactsSelection';
import AddNewContact from './payflow/AddNewContact';
import ContactAmount from './payflow/ContactAmount';
import { PayFlowProvider } from '@/contexts/PayFlowContext';
import Profile from './Profile';
import AccountDetail from './AccountDetail';
import PaymentDetail from './PaymentDetail';
import UserCreate from './onboarding/UserCreate';
import UseSelection from './onboarding/UseSelection';
import UserReview from './onboarding/UserReview';
import BankProfile from './onboarding/BankProfile';
import UserEnding from './onboarding/UserEnding';

// Como agregar una screen
// 1ro agregar la screen en las props
// 2ndo definir los parametros de la pantalla entre llaves, estos parametros son los strings que se pasan entre pantalla, llamados route params
export type AppStackParamList = {
  MainTabs: { screen?: 'Home' | 'Pagos destino' };
  Details: { id: number; offeringType?: string };
  CreatePayFlow: { selectedContacts?: string[] } | undefined;
  ContactsSelection: { selectedContacts: string[] };
  AddNewContact: { returnSelectedContacts: string[] };
  ContactAmount: { contactId: string; selectedContacts: string[] };
  Profile: undefined;
  AccountDetail: undefined;
  PaymentDetail: { paymentId: number };
  UserCreate: undefined;
  UseSelection: undefined;
  UserReview: undefined;
  BankProfile: undefined;
  UserEnding: undefined;
};

const Tab = createBottomTabNavigator();
const AppStack = createNativeStackNavigator<AppStackParamList>();

function MainTabs() {
  const options = {
    headerShown: false,
    tabBarHideOnKeyboard: true,
    tabBarStyle: { height: 70, paddingTop: 10 },
  } as const;

  return (
    <Tab.Navigator screenOptions={options}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarActiveTintColor: colors.primary,
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: 12,
                fontFamily: fonts.base,
                color: focused ? colors.primary : 'black',
              }}
            >
              Home
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <HomeIcon
              width={28}
              height={28}
              stroke={focused ? colors.primary : 'black'}
              color={focused ? colors.primary : 'black'}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Pagos destino"
        component={PagosDestino}
        options={{
          tabBarActiveTintColor: colors.primary,
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: 12,
                fontFamily: fonts.base,
                color: focused ? colors.primary : 'black',
              }}
            >
              Pagos destino
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <ExchangeIcon
              width={28}
              height={28}
              stroke={focused ? colors.primary : 'black'}
              color={focused ? colors.primary : 'black'}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function HomeLayout() {
  return (
    <PayFlowProvider>
      <AppStack.Navigator screenOptions={{ headerShown: false }}>
        <AppStack.Screen name="MainTabs" component={MainTabs} />
        <AppStack.Screen name="UserCreate" component={UserCreate} />
        <AppStack.Screen name="UseSelection" component={UseSelection} />
        <AppStack.Screen name="UserReview" component={UserReview} />
        <AppStack.Screen name="BankProfile" component={BankProfile} />
        <AppStack.Screen name="UserEnding" component={UserEnding} />
        <AppStack.Screen name="CreatePayFlow" component={CreatePayFlow} />
        <AppStack.Screen
          name="ContactsSelection"
          component={ContactsSelection}
        />
        <AppStack.Screen name="ContactAmount" component={ContactAmount} />
        <AppStack.Screen name="AddNewContact" component={AddNewContact} />
        <AppStack.Screen name="Profile" component={Profile} />
        <AppStack.Screen name="AccountDetail" component={AccountDetail} />
        <AppStack.Screen name="PaymentDetail" component={PaymentDetail} />
        {/* <AppStack.Screen name="Details" component={Details} /> */}
        {/* Screens van aca */}
      </AppStack.Navigator>
    </PayFlowProvider>
  );
}

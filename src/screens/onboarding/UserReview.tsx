import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Button from '@/components/Button';
import Header from '@/components/Header';
import ScreenWrapper from '@/components/ScreenWrapper';
import { AppStackParamList } from '../HomeLayout';
import ArrowRight from 'react-native-vector-icons/Feather';
import colors from '@/utils/colors';
import FolderIcon from '@/assets/FolderIcon.svg';
import OutputIcon from '@/assets/OutputIcon.svg';
import TimerIcon from '@/assets/TimerIcon.svg';
import CopyIcon from '@/assets/CopyIcon.svg';
import Clipboard from '@react-native-clipboard/clipboard';
import { showSuccess } from '@/components/ToastProvider';

const DUMMY = [
  {
    id: 1,
    title: 'Creá clientes y/o proyectos',
    subtitle: 'Mantené tus pagos organizados en un solo lugar',
    icon: <FolderIcon width={24} height={24} />,
  },
  {
    id: 2,
    title: 'Distribuí los pagos',
    subtitle:
      'Dirigí los pagos que te adeuden a quien le debas pagar sin pasar por vos',
    icon: <OutputIcon width={24} height={24} />,
  },
  {
    id: 3,
    title: 'Programá pagos recordatorios',
    subtitle:
      'Enviá mails automáticos a tus deudores, programá fechas y montos',
    icon: <TimerIcon width={24} height={24} />,
  },
];

export default function UserReview() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const [userName, setUserName] = useState('JohnDoe');
  // const copyToClipboard = () => {
  //   Clipboard.setString(`Pay-tree.com/${userName.trim()}`);
  //   showSuccess('Nombre copiado al portapapeles');
  // };

  return (
    <ScreenWrapper padding={16}>
      <Header onBack title="" onPress={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          gap: 12,
          alignItems: 'center',
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={styles.title}>¡Genial! Ya tenés tu Pay-tree</Text>
          <Text style={styles.subtitle}>
            Esto nos ayudará a personalizar tu experiencia
          </Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {userName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'center',
              width: '50%',
            }}
          >
            <Text
              style={{
                fontSize: 22,
                fontWeight: '700',
                color: 'black',
                fontFamily: 'Inter_18pt-Regular',
                letterSpacing: -1,
              }}
            >
              {userName}
            </Text>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '700',
                color: '#999999',
                fontFamily: 'Inter_18pt-Regular',
                letterSpacing: -1,
              }}
            >
              {'Pay-tree.com/' + userName}
            </Text>
          </View>
        </View>
        <View style={styles.listContainer}>
          {DUMMY.map(item => (
            <View key={item.id} style={styles.itemContainer}>
              <View style={styles.itemIcon}>{item.icon}</View>
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
              </View>
            </View>
          ))}
        </View>

        <Button
          label="Ingresar"
          onPress={() => navigation.navigate('BankProfile')}
          variant="primary"
          style={{ marginTop: 10 }}
          icon={<ArrowRight size={24} name="arrow-right" color="white" />}
          direction="reverse"
        />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 42,
    marginVertical: 16,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#999999',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    textAlign: 'center',
    lineHeight: 20,
    width: '70%',
  },
  cardContainer: {
    width: '100%',
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.grayBorderLight,
    alignItems: 'center',
  },
  listContainer: {
    width: '100%',
    gap: 16,
    marginTop: 24,
  },
  itemContainer: {
    width: '100%',
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  itemContent: {
    justifyContent: 'center',
    flex: 1,
  },
  itemIcon: {
    alignItems: 'center',
    marginTop: 6,
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    marginBottom: 8,
  },
  itemSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#999999',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    marginRight: 12,
    backgroundColor: '#603636',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 48,
    fontWeight: '700',
    color: 'white',
    fontFamily: 'Inter_18pt-Regular',
  },
});

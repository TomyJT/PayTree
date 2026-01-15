import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  FlatList,
  StyleSheet,
  Image,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Button from '@/components/Button';
import Header from '@/components/Header';
import ScreenWrapper from '@/components/ScreenWrapper';
import { AppStackParamList } from '../HomeLayout';
import ArrowRight from 'react-native-vector-icons/Feather';
import FamilyFriends from '@/assets/FamilyFriends.png';
import Independent from '@/assets/Independent.png';
import WorkTeam from '@/assets/WorkTeam.png';
import colors from '@/utils/colors';
import { useOnboardingStore } from '@/store/useOnboardingStore';

const DUMMY = [
  {
    id: 1,
    title: 'Familiares y amigos',
    subtitle:
      'Utilizá tu cuenta para realizar pagos cotidianos o deudas pequeñas',
    image: FamilyFriends,
    type: 'FAMILY',
  },
  {
    id: 2,
    title: 'Trabajo independiente',
    subtitle: 'Organiza los pagos por cliente y/o proyecto',
    image: Independent,
    type: 'FREELANCER',
  },
  {
    id: 3,
    title: 'Equipos de trabajo',
    subtitle:
      'Reparte pagos entre tu equipo con un cliente en común, cobra de manera independiente',
    image: WorkTeam,
    type: 'WORKTEAM',
  },
];

export default function UseSelection() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const setUseType = useOnboardingStore(state => state.setUseType);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <ScreenWrapper padding={16}>
      <Header onBack title="" onPress={() => navigation.goBack()} />
      <View
        style={{
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          flex: 1,
          marginBottom: 40,
        }}
      >
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={styles.title}>¿Qué uso pensás darle a tu Pay-tree?</Text>
          <Text style={styles.subtitle}>
            Esto nos ayudará a personalizar tu experiencia
          </Text>
        </View>
        <FlatList
          data={DUMMY}
          keyExtractor={(item, index) => index + item.title}
          renderItem={({ item }) => {
            const isSelected = selectedType === item.type;
            return (
              <Pressable
                style={[
                  styles.cardContainer,
                  {
                    borderColor: isSelected
                      ? colors.primary
                      : colors.grayBorderLight,
                    borderWidth: isSelected ? 2 : 1,
                  },
                ]}
                onPress={() => setSelectedType(item.type)}
              >
                <Image
                  source={item.image}
                  style={styles.image}
                  resizeMode="contain"
                />
                <View
                  style={{
                    justifyContent: 'center',
                    width: '70%',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 22,
                      fontWeight: '700',
                      color: 'black',
                      fontFamily: 'Inter_18pt-Regular',
                      letterSpacing: -1,
                      marginBottom: 8,
                    }}
                  >
                    {item.title}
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
                    {item.subtitle}
                  </Text>
                </View>
              </Pressable>
            );
          }}
          contentContainerStyle={styles.lastMovementsListContent}
        />

        <Button
          label="Ingresar"
          onPress={() => {
            setUseType(selectedType as 'FAMILY' | 'FREELANCER' | 'WORKTEAM');
            navigation.navigate('UserReview');
          }}
          variant="primary"
          style={{ marginTop: 10 }}
          icon={<ArrowRight size={24} name="arrow-right" color="white" />}
          direction="reverse"
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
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
    maxWidth: '100%',
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.grayBorderLight,
  },
  image: {
    width: 100,
    height: 100,
    marginRight: 12,
  },
  lastMovementsListContent: {
    width: '100%',
    gap: 16,
    marginTop: 24,
  },
});

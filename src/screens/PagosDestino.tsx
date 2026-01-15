import ScreenWrapper from '@/components/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { AppStackParamList } from './HomeLayout';
import HeaderPhoto from '@/components/HeaderPhoto';
import PagosCard from '@/components/PagosCard';
import PagosMovementCard from '@/components/PagosMovementCard';

const DUMMY1 = [
  {
    paidNumber: 24000,
    owedNumber: 40000,
    title: 'Francisco Abello & Asociados',
    subtitle: '10 Proyectos',
  },
  {
    paidNumber: 16500,
    owedNumber: 150000,
    title: 'Frintercambios',
    subtitle: '8 Proyectos',
  },
  {
    paidNumber: 2500,
    owedNumber: 10000,
    title: 'Francisco Abello & Asociados',
    subtitle: '10 Proyectos',
  },
];

const DUMMY2 = [
  {
    id: 1,
    name: 'Robert Daniel Jr',
    company: 'Francisco Abello y Asociados',
    date: '15 sep 2025',
    movement: 1500,
  },
  {
    id: 2,
    name: 'Freentercambios',
    company: 'Francisco Abello y Asociados',
    date: '15 sep 2025',
    movement: 200,
  },
];

const PagosDestino = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const renderHeader = () => (
    <View>
      <Text style={styles.sectionText}>Cuentas destino</Text>
      <FlatList
        data={DUMMY1}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index + item.title}
        renderItem={({ item }) => (
          <PagosCard
            title={item.title}
            subtitle={item.subtitle}
            paidNumber={item.paidNumber}
            owedNumber={item.owedNumber}
            onPress={() => navigation.navigate('AccountDetail')}
          />
        )}
        contentContainerStyle={styles.vigentesListContent}
      />
      <Text style={styles.sectionText}>Últimos movimientos</Text>
    </View>
  );

  return (
    <ScreenWrapper backgroundColor="#fff">
      <HeaderPhoto
        onBack={false}
        title="Pagos Destino"
        onPress={() => console.log('!')}
        onPressProfile={() => navigation.navigate('Profile')}
      />
      <FlatList
        data={DUMMY2}
        keyExtractor={(item, index) => index + item.name}
        renderItem={({ item }) => (
          <PagosMovementCard
            name={item.name}
            company={item.company}
            date={item.date}
            movement={item.movement}
            onPress={() =>
              navigation.navigate('PaymentDetail', {
                paymentId: item.id,
              })
            }
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.lastMovementsListContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </ScreenWrapper>
  );
};

export default PagosDestino;

const styles = StyleSheet.create({
  vigentesListContent: {
    paddingHorizontal: 2,
    paddingVertical: 8,
    gap: 16,
  },
  lastMovementsListContent: {
    width: '100%',
    paddingHorizontal: 16,
    gap: 16,
    marginTop: 8,
    paddingBottom: 100,
    backgroundColor: '#f6f6f6',
  },
  sectionText: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
    marginVertical: 8,
    paddingHorizontal: 16,
  },
});

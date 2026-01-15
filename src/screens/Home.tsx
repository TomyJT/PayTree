import Button from '@/components/Button';
import ScreenWrapper from '@/components/ScreenWrapper';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import HeaderPhoto from '@/components/HeaderPhoto';
import VigentesCard from '@/components/VigentesCard';
import LastMovementsCard from '@/components/LastMovementsCard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from './HomeLayout';

const DUMMY1 = [
  {
    percentaje: 10,
    title: 'Francisco Abello & Asociados',
    subtitle: '10 Proyectos',
  },
  {
    percentaje: 60,
    title: 'Frintercambios',
    subtitle: '8 Proyectos',
  },
  {
    percentaje: 30,
    title: 'Francisco Abello & Asociados',
    subtitle: '10 Proyectos',
  },
];

const DUMMY2 = [
  {
    name: 'Francisco Abello y Asociados',
    participants: ['Norberto lopez', 'Clau Gomez', 'Fredy Villegas'],
    date: '15 sep 2025',
    movement: 1500,
  },
  {
    name: 'Freentercambios',
    participants: ['Tú'],
    date: '15 sep 2025',
    movement: 200,
  },
  {
    name: 'Francisco Abello y Asociados',
    participants: ['Norberto lopez', 'Clau Gomez', 'Fredy Villegas'],
    date: '15 sep 2025',
    movement: 1500,
  },
];

type HomeScreenNavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'MainTabs'
>;

function Home() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const renderHeader = () => (
    <View>
      <Text style={styles.sectionText}>Vigentes</Text>
      <FlatList
        data={DUMMY1}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index + item.title}
        renderItem={({ item }) => (
          <VigentesCard
            percentaje={item.percentaje}
            title={item.title}
            subtitle={item.subtitle}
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
        title="PayTree"
        onPress={() => console.log('!')}
        onPressProfile={() => navigation.navigate('Profile')}
      />
      <FlatList
        data={DUMMY2}
        keyExtractor={(item, index) => index + item.name}
        renderItem={({ item }) => (
          <LastMovementsCard
            name={item.name}
            participants={item.participants}
            date={item.date}
            movement={item.movement}
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.lastMovementsListContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
      <Button
        label={'+ Crear un nuevo Pay'}
        direction="reverse"
        // onPress={() => navigation.navigate('CreatePayFlow')}
        onPress={() => navigation.navigate('UserCreate')}
        variant="primary"
        border="square"
        width={'90%'}
        style={{ position: 'absolute', bottom: 16, alignSelf: 'center' }}
      />
    </ScreenWrapper>
  );
}

export default Home;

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

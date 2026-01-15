import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import ScreenWrapper from '@/components/ScreenWrapper';
import Header from '@/components/Header';
import { useNavigation } from '@react-navigation/native';
import { AppStackParamList } from './HomeLayout';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LeafIcon from '@/assets/LeafIcon';
import CopyIcon from '@/assets/CopyIcon.svg';
import PencilIcon from '@/assets/PencilIcon.svg';
import colors from '@/utils/colors';
import { getPercentage } from '@/utils/percentage';
import Svg, { Circle } from 'react-native-svg';
import PagosMovementCard from '@/components/PagosMovementCard';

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

const AccountDetail = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const size = 70;
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const paidAmount = 20098;
  const totalAmount = 40098;
  const percentage = Math.round(getPercentage(paidAmount, totalAmount));
  const progress = (percentage / 100) * circumference;

  return (
    <ScreenWrapper backgroundColor="#fff">
      <Header
        title="Crear nuevo Pay"
        onPress={() => navigation.goBack()}
        onBack={true}
      />
      <View style={styles.container}>
        <View style={styles.contactCard}>
          <LeafIcon width={32} height={32} color={colors.primary} />
          <View style={styles.dataContainer}>
            <Text style={styles.dataText}>Banco Galicia</Text>
            <Text style={styles.dataText}>ROBERT DANIEL JR</Text>
            <Text style={styles.dataText}>CTA: 4038013-1 680-9</Text>
            <Text style={styles.dataText}>CBU: 00706809-30004038013192</Text>
            <Text style={styles.dataText}>ALIAS: IVAN.DINERO.VERON</Text>
            <Text style={styles.dataText}>CUIL: 20-36688645-2</Text>
          </View>
          <CopyIcon width={32} height={32} />
        </View>
        <View style={styles.balanceCard}>
          <View style={styles.circleContainer}>
            <Svg width={size} height={size} style={styles.svg}>
              {/* Background circle */}
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={colors.grayBorderLight}
                strokeWidth={strokeWidth}
                fill="none"
              />
              {/* Progress circle */}
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={colors.primary}
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - progress}
                strokeLinecap="round"
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            </Svg>
            <View style={styles.percentageContainer}>
              <Text style={styles.percentageText}>{percentage}%</Text>
            </View>
          </View>
          <View style={styles.balanceTextContainer}>
            <Text style={styles.saldoText}>Saldo</Text>
            <Text style={styles.amountText}>
              <Text style={styles.paidAmount}>
                ${paidAmount.toLocaleString()}
              </Text>{' '}
              de ${totalAmount.toLocaleString()}
            </Text>
          </View>
          <PencilIcon width={24} height={24} />
        </View>
        <Text style={styles.sectionText}>Últimos movimientos</Text>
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
          contentContainerStyle={styles.lastMovementsListContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      </View>
    </ScreenWrapper>
  );
};

export default AccountDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contactCard: {
    backgroundColor: '#F2F8FF',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  dataContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  dataText: {
    fontSize: 16,
    color: colors.blackText,
    fontWeight: '500',
  },
  balanceCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.grayBorderLight,
  },
  circleContainer: {
    position: 'relative',
  },
  svg: {
    transform: [{ scaleX: -1 }],
  },
  percentageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentageText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    fontFamily: 'Inter_18pt-Regular',
  },
  balanceTextContainer: {
    flex: 1,
    marginLeft: 16,
    flexDirection: 'column',
  },
  saldoText: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
  },
  amountText: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
  },
  paidAmount: {
    color: colors.primary,
    fontWeight: '700',
  },
  sectionText: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
    marginTop: 24,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  lastMovementsListContent: {
    width: '100%',
    paddingHorizontal: 16,
    gap: 16,
    marginTop: 8,
  },
});

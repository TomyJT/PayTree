import colors from '@/utils/colors';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import ArrowSplit from '@/assets/ArrowSplitIcon.svg';

interface Props {
  name: string;
  company?: string;
  date?: string;
  movement: number;
  onPress: () => void;
}

const PagosMovementCard: React.FC<Props> = ({
  name,
  company,
  date,
  movement,
  onPress,
}) => {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.dateContainer}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
          {name}
        </Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <View style={styles.companyContainer}>
        <ArrowSplit width={28} height={28} />
        <Text style={styles.companyName}>{company}</Text>
      </View>
      <Text style={styles.movement}>{`+ ARS ${movement}`}</Text>
    </Pressable>
  );
};

export default PagosMovementCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    minWidth: '100%',
    gap: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
    maxWidth: '60%',
  },
  companyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  companyName: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
    marginLeft: 8,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  date: {
    fontSize: 18,
    color: '#636363',
    fontWeight: '500',
    fontFamily: 'Inter_18pt-Regular',
  },
  movement: {
    fontSize: 18,
    color: colors.success,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
  },
});

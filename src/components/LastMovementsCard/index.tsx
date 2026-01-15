import colors from '@/utils/colors';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

interface Props {
  name: string;
  participants?: string[];
  date?: string;
  movement: number;
}

const LastMovementsCard: React.FC<Props> = ({ name, participants, date, movement }) => {

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <View>
        <FlatList
          data={participants}
          keyExtractor={(item, index) => index + item}
          renderItem={({ item }) => (
            <Text style={styles.participantText}>{item}</Text>
          )}
          contentContainerStyle={styles.participantList}
          />
      </View>
      <View style={styles.dateContainer}>
        <Text style={styles.date}>{date}</Text>
        <Text style={styles.movement}>{`+ ARS ${movement}`}</Text>
      </View>
    </View>
  );
};

export default LastMovementsCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    minWidth: '100%',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
  },
  participantList:{
    borderLeftWidth: 1,
    borderLeftColor:colors.grayText,
    paddingLeft: 8,
  },
  participantText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.grayText,
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
  },
  dateContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    marginTop: 8,
  },
  date: {
    fontSize: 18,
    color: '#636363',
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
  },
  movement:{
    fontSize: 18,
    color:colors.success,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
  }
});

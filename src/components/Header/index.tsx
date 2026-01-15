import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import fontSizes from '@/utils/fontSizes';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Props {
  onPress: () => void;
  title: string;
  onBack: boolean;
  icon?: string;
}

const Header: React.FC<Props> = ({
  onPress,
  title = 'Header',
  onBack = true,
  icon = 'chevron-back',
}) => {
  return (
    <View style={styles.container}>
      {onBack && (
        <TouchableOpacity onPress={onPress} style={styles.backButton}>
          <Ionicons name={icon} size={32} color="black" />
        </TouchableOpacity>
      )}
      <Text style={styles.label}>{title}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  label: {
    color: 'black',
    fontSize: fontSizes.xl,
    fontWeight: '700',
  },
  backButton: {
    position: 'absolute',
    left: 0,
  },
});

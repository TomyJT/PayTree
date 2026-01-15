import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import React from 'react';
import fontSizes from '@/utils/fontSizes';
import colors from '@/utils/colors';

interface Props {
  onPress: () => void;
  title: string;
  onBack?: boolean;
  onPressProfile?: () => void;
}

const HeaderPhoto: React.FC<Props> = ({
  onPress,
  title = 'Header',
  onBack = true,
  onPressProfile,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{title}</Text>
      <Pressable
        style={({ pressed }) => [
          styles.buttonContainer,
          {
            borderWidth: 1.5,
            borderColor: pressed ? colors.primary : 'white',
            opacity: pressed ? 0.85 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
        hitSlop={8}
        android_ripple={{
          color: 'rgba(255, 255, 255, 0.3)',
          borderless: false,
        }}
        onPress={onPressProfile}
      >
        <Image
          style={{
            width: 50,
            height: 50,
          }}
          source={require('@/assets/ProfilePhoto.png')}
        />
      </Pressable>
    </View>
  );
};

export default HeaderPhoto;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 16,
    alignItems: 'flex-start',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: '#ffffff',
  },
  label: {
    color: 'black',
    fontSize: fontSizes.xxl,
    fontWeight: '700',
  },
  buttonContainer: {
    width: 55,
    height: 55,
    borderRadius: 200,
    position: 'absolute',
    right: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

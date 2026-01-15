import fonts from '@/utils/fonts';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { Animated, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../../App';
import colors from '@/utils/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'SplashScreen'>;

function SplashScreen({ navigation }: Props) {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);
  const duration = 800;
  const translateY = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
      speed: 8,
      bounciness: 20,
    }).start();
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ transform: [{ translateY }] }}>
        <Text style={styles.text}>BusinessApp</Text>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  text: {
    color: 'white',
    textAlign: 'center',
    fontSize: 48,
    fontFamily: 'PlaywriteCA-VariableFont_wght',
  },
});

export default SplashScreen;

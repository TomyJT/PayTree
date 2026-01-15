import React from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Keyboard,
  Text,
  View,
} from 'react-native';
// Temporarily disabled for debugging
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  children: React.ReactNode;
  padding?: number;
  title?: string;
  dismissOnTapOutside?: boolean;
  backgroundColor?: string;
}

const ScreenWrapper: React.FC<Props> = ({
  children,
  padding,
  title,
  dismissOnTapOutside = false,
  backgroundColor = 'white',
}) => {
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{
        paddingHorizontal: padding,
        backgroundColor: backgroundColor,
        flex: 1,
        paddingTop: 40,
      }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {dismissOnTapOutside ? (
          <Pressable style={{ flex: 1 }} onPress={Keyboard.dismiss}>
            {title && <Text style={styles.text}>{title}</Text>}
            {children}
          </Pressable>
        ) : (
          <>
            {title && <Text style={styles.text}>{title}</Text>}
            {children}
          </>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  text: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
    marginTop: 30,
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
  },
});

import colors from '@/utils/colors';
import React, { ReactNode } from 'react';
import {
  DimensionValue,
  StyleProp,
  StyleSheet,
  Text,
  Pressable,
  View,
  ViewStyle,
  Platform,
} from 'react-native';

const VARIANT_STYLES = {
  primary: {
    backgroundColor: colors.primary,
    textColor: 'white',
    borderColor: 'transparent',
  },
  secondary: {
    backgroundColor: 'white',
    textColor: 'black',
    borderColor: colors.grayBorder,
  },
  gray: {
    backgroundColor: '#E0E0E0',
    textColor: 'black',
    borderColor: 'transparent',
  },
  blue: {
    backgroundColor: colors.secondary,
    textColor: 'white',
    borderColor: 'transparent',
  },
  green: {
    backgroundColor: 'white',
    textColor: colors.success,
    borderColor: 'transparent',
  },
};

type VariantType = keyof typeof VARIANT_STYLES;

interface Props {
  label: string;
  onPress: () => void;
  variant: VariantType;
  width?: DimensionValue;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  border?: 'rounded' | 'square';
  icon?: ReactNode;
  direction?: 'normal' | 'reverse';
  onLongPress?: () => void;
  hitSlop?: number;
}

const Button: React.FC<Props> = ({
  label,
  onPress,
  variant = 'primary',
  width = '100%',
  style,
  disabled = false,
  border,
  icon,
  direction,
  onLongPress,
  hitSlop = 8,
}) => {
  const currentVariant = VARIANT_STYLES[variant];
  const isDisabled = disabled === true;
  const backgroundColor = isDisabled ? '#B7B7B7' : currentVariant.backgroundColor;

  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      onLongPress={onLongPress}
      hitSlop={hitSlop}
      android_ripple={{
        color: 'rgba(255, 255, 255, 0.3)',
        borderless: false,
      }}
      style={({ pressed }) => [
        styles.buttonContainer,
        {
          backgroundColor,
          width,
          borderRadius: border === 'rounded' ? 200 : 8,
          borderWidth: variant === 'secondary' ? 1.5 : 0,
          borderColor: currentVariant.borderColor,
          opacity: pressed && !isDisabled ? 0.85 : 1,
          transform: [{ scale: pressed && !isDisabled ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            flexDirection: direction === 'reverse' ? 'row-reverse' : 'row',
          },
        ]}
      >
        {icon}
        <Text
          style={[
            styles.buttonText,
            {
              color: currentVariant.textColor,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  buttonContainer: {
    paddingHorizontal: 16,
    backgroundColor: colors.primary,
    borderRadius: 4,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
  },
  iconContainer: {
    alignItems: 'center',
    gap: 10,
  },
});

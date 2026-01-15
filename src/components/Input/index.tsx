import React, { ReactNode, useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardTypeOptions,
  Text,
  DimensionValue,
} from 'react-native';
import colors from '@/utils/colors';
import EyeIcon from 'react-native-vector-icons/Ionicons';

interface Props {
  value: string | undefined;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  type?: string;
  keyboardType?: KeyboardTypeOptions | undefined;
  multiline?: boolean;
  numberOfLines?: number;
  error?: string;
  icon?: ReactNode;
  border?: 'rounded' | 'square';
  onBlur?: () => void;
  rightElement?: ReactNode;
  style?: any;
  minWidth?: DimensionValue;
  phoneMode?: boolean;
  editable?: boolean;
  prefix?: string;
}

const Input: React.FC<Props> = ({
  value,
  onChangeText,
  placeholder,
  type,
  keyboardType,
  multiline,
  numberOfLines,
  error,
  icon,
  border = 'square',
  onBlur,
  rightElement,
  style,
  secureTextEntry,
  minWidth = '100%',
  phoneMode = false,
  editable = true,
  prefix,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [inputHeight, setInputHeight] = useState(50);
  const [selection, setSelection] = useState<
    { start: number; end: number } | undefined
  >(undefined);

  const toggleVisibility = () => setIsVisible(!isVisible);
  const isPassword = secureTextEntry || type === 'password';
  const formatPhoneDisplay = (digits: string) => {
    const clean = digits.replace(/\D/g, '');
    if (clean.length <= 2) return clean;
    if (clean.length <= 6) return `${clean.slice(0, 2)} ${clean.slice(2)}`;
    return `${clean.slice(0, 2)} ${clean.slice(2, 6)} ${clean.slice(6, 10)}`;
  };

  const handleTextChange = (text: string) => {
    if (phoneMode) {
      const clean = text.replace(/\D/g, '');
      onChangeText(clean);
    } else if (prefix) {
      // If there's a prefix, ensure it's always there and only capture text after it
      if (text.startsWith(prefix)) {
        onChangeText(text.slice(prefix.length));
      } else if (text.length < prefix.length) {
        // User tried to delete the prefix, prevent it
        onChangeText('');
      }
    } else {
      onChangeText(text);
    }
  };

  const handleSelectionChange = (event: any) => {
    if (prefix) {
      const { start, end } = event.nativeEvent.selection;
      const prefixLength = prefix.length;

      // Prevent cursor from going before the prefix
      if (start < prefixLength || end < prefixLength) {
        setSelection({ start: prefixLength, end: prefixLength });
      } else {
        setSelection(undefined);
      }
    }
  };

  const displayValue = phoneMode
    ? formatPhoneDisplay(value || '')
    : prefix
      ? prefix + (value || '')
      : value;

  return (
    <View>
      <View
        style={[
          styles.inputContainer,
          { borderRadius: border === 'square' ? 8 : 200 },
          { minWidth },
          { height: inputHeight },
        ]}
      >
        {icon && icon}
        {phoneMode && <Text style={styles.prefix}> +54 |</Text>}
        <View style={{ flex: 1, position: 'relative' }}>
          <TextInput
            placeholder={prefix ? '' : placeholder}
            style={[styles.input, style, { height: inputHeight - 16 }]}
            onFocus={() => setIsFocused(true)}
            onBlur={onBlur}
            secureTextEntry={type === 'password' && !isVisible}
            value={displayValue}
            onChangeText={handleTextChange}
            onSelectionChange={handleSelectionChange}
            selection={selection}
            keyboardType={keyboardType}
            multiline={multiline}
            contextMenuHidden={false}
            autoComplete="off"
            editable={editable}
            numberOfLines={numberOfLines ?? 4}
            placeholderTextColor={'#A1A1A1'}
            {...props}
          />
        </View>
        {rightElement && (
          <View style={styles.iconContainer}>{rightElement}</View>
        )}
        {isPassword && (
          <TouchableOpacity
            onPress={toggleVisibility}
            style={styles.iconContainer}
          >
            {isVisible ? (
              <EyeIcon name="eye-off-outline" size={28} color="black" />
            ) : (
              <EyeIcon name="eye-outline" size={28} color="black" />
            )}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  inputContainer: {
    minWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: 16,
    minHeight: 50,
    backgroundColor: '#fff',
    borderColor: colors.grayBorder,
  },
  input: {
    flex: 1,
    fontSize: 18,
    padding: 0,
    color: 'black',
    marginLeft: 8,
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
  },
  iconContainer: {
    position: 'absolute',
    right: 25,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  multiline: {
    height: 100,
  },
  prefix: {
    fontSize: 18,
    color: 'black',
  },
  errorText: {
    color: 'red',
    fontSize: 13,
    marginTop: 4,
    marginLeft: 4,
  },
});

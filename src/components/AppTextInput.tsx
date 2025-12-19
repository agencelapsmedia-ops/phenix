import { colors } from '@/src/constants/colors';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, TouchableOpacity, View, ViewStyle } from 'react-native';

type Props = {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  secureToggle?: boolean;
} & TextInputProps;

export const AppTextInput: React.FC<Props> = ({
  label,
  error,
  containerStyle,
  leftIcon,
  rightIcon,
  secureToggle,
  secureTextEntry,
  onFocus,
  onBlur,
  ...rest
}) => {
  const [hidden, setHidden] = useState<boolean>(!!secureTextEntry);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[
        styles.inputWrapper,
        isFocused && styles.inputFocused,
        error ? styles.inputError : null
      ]}>
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          style={styles.input}
          secureTextEntry={hidden}
          placeholderTextColor={colors.text.tertiary}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
        {secureToggle ? (
          <TouchableOpacity onPress={() => setHidden((prev) => !prev)} accessibilityRole="button">
            <Text style={styles.toggle}>{hidden ? 'SHOW' : 'HIDE'}</Text>
          </TouchableOpacity>
        ) : rightIcon ? (
          <View style={styles.icon}>{rightIcon}</View>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: colors.text.secondary,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E5E7EB', // Lighter border by default
    borderRadius: 8, // Square corners
    paddingHorizontal: 14,
    backgroundColor: '#F9FAFB', // Slight grey background
    height: 50,
  },
  inputFocused: {
    borderColor: colors.primary,
    backgroundColor: '#FFFFFF',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text.primary,
  },
  icon: {
    marginRight: 10,
  },
  toggle: {
    marginLeft: 10,
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  error: {
    marginTop: 6,
    fontSize: 12,
    color: colors.error,
  },
  inputError: {
    borderColor: colors.error,
  },
});

export default AppTextInput;


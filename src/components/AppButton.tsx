import { colors } from '@/src/constants/colors';
import React from 'react';
import { ActivityIndicator, GestureResponderEvent, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';

type Props = {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  variant?: 'primary' | 'ghost';
};

export const AppButton: React.FC<Props> = ({
  title,
  onPress,
  disabled,
  loading,
  style,
  variant = 'primary',
}) => {
  const isDisabled = disabled || loading;
  const backgroundColor = variant === 'primary' ? colors.primary : 'transparent';
  const borderColor = variant === 'primary' ? colors.primary : colors.primary;
  const textColor = variant === 'primary' ? '#FFFFFF' : colors.primary;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        { backgroundColor, borderColor, opacity: isDisabled ? 0.6 : 1 },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.title, { color: textColor }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8, // VoltCore styling: slightly round, not pill
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  title: {
    fontWeight: '600', // Cleaner weight
    fontSize: 16,
  },
});

export default AppButton;


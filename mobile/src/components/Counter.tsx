import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';

interface CounterProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  maxValue?: number;
  minValue?: number;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const Counter: React.FC<CounterProps> = ({
  value,
  onIncrement,
  onDecrement,
  maxValue = 10,
  minValue = 0,
  disabled = false,
  size = 'medium',
}) => {
  const canIncrement = value < maxValue && !disabled;
  const canDecrement = value > minValue && !disabled;

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: styles.smallContainer,
          button: styles.smallButton,
          text: styles.smallText,
        };
      case 'large':
        return {
          container: styles.largeContainer,
          button: styles.largeButton,
          text: styles.largeText,
        };
      default:
        return {
          container: styles.mediumContainer,
          button: styles.mediumButton,
          text: styles.mediumText,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <View style={[styles.container, sizeStyles.container]}>
      <IconButton
        icon="minus"
        size={size === 'small' ? 16 : size === 'large' ? 24 : 20}
        onPress={onDecrement}
        disabled={!canDecrement}
        style={[
          styles.button,
          sizeStyles.button,
          !canDecrement && styles.buttonDisabled,
        ]}
        iconColor={canDecrement ? '#4CAF50' : '#ccc'}
      />

      <View style={styles.valueContainer}>
        <Text style={[styles.value, sizeStyles.text]}>{value}</Text>
      </View>

      <IconButton
        icon="plus"
        size={size === 'small' ? 16 : size === 'large' ? 24 : 20}
        onPress={onIncrement}
        disabled={!canIncrement}
        style={[
          styles.button,
          sizeStyles.button,
          !canIncrement && styles.buttonDisabled,
        ]}
        iconColor={canIncrement ? '#4CAF50' : '#ccc'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  smallContainer: {
    height: 32,
  },
  mediumContainer: {
    height: 40,
  },
  largeContainer: {
    height: 48,
  },
  button: {
    margin: 0,
    backgroundColor: 'transparent',
  },
  smallButton: {
    width: 32,
    height: 32,
  },
  mediumButton: {
    width: 40,
    height: 40,
  },
  largeButton: {
    width: 48,
    height: 48,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  valueContainer: {
    minWidth: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  value: {
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
});

export default Counter;

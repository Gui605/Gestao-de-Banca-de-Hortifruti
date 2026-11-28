import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
  iconName?: keyof typeof Ionicons.glyphMap;
}

export function Button({
  title,
  loading = false,
  variant = 'primary',
  iconName,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        variant === 'primary' ? styles.primary : styles.secondary,
        (disabled || loading) && styles.disabled,
      ]}
      activeOpacity={0.8}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? styles.primaryTitle.color : styles.secondaryTitle.color}
        />
      ) : (
        <View style={styles.content}>
          {iconName && (
            <Ionicons
              name={iconName}
              size={20}
              color={variant === 'primary' ? styles.primaryTitle.color : styles.secondaryTitle.color}
              style={styles.icon}
            />
          )}
          <Text
            style={[
              styles.title,
              variant === 'primary' ? styles.primaryTitle : styles.secondaryTitle,
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
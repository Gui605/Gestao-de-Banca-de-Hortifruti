import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../global/themes';
import { styles } from './styles';

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const getTabIcon = (routeName: string, isFocused: boolean): keyof typeof Ionicons.glyphMap => {
    switch (routeName) {
      case 'CadastroProduto':
        return isFocused ? 'add-circle' : 'add-circle-outline';
      case 'ControleEstoque':
        return isFocused ? 'basket' : 'basket-outline';
      case 'SaidaProduto':
        return isFocused ? 'remove-circle' : 'remove-circle-outline';
      default:
        return 'ellipse';
    }
  };

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? String(options.tabBarLabel)
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            style={[styles.tabButton, isFocused && styles.tabButtonActive]}
            activeOpacity={0.75}
          >
            <Ionicons
              name={getTabIcon(route.name, isFocused)}
              size={24}
              color={isFocused ? theme.Colors.primary : theme.Colors.earthMedium}
            />
            <Text
              style={[
                styles.tabLabel,
                isFocused ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
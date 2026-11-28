import React from 'react';
import { TouchableOpacity, Alert, Platform } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { theme } from '../../global/themes';
import { styles } from './styles';

export function LogoutButton() {
  const navigation = useNavigation();

  function executeLogout() {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
  }

  function handleLogout() {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm('Deseja realmente sair para a tela inicial de login?');
      if (confirmed) {
        executeLogout();
      }
      return;
    }

    Alert.alert(
      'Fechar Banca',
      'Deseja realmente sair para a tela inicial de login?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: executeLogout,
        },
      ]
    );
  }

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={handleLogout}
      activeOpacity={0.75}
      accessibilityLabel="Sair para tela inicial"
    >
      <Ionicons
        name="log-out-outline"
        size={22}
        color={theme.Colors.danger}
      />
    </TouchableOpacity>
  );
}
import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    borderRadius: theme.BorderRadius.round,
    backgroundColor: theme.Colors.dangerLight,
    borderWidth: 1,
    borderColor: theme.Colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
});
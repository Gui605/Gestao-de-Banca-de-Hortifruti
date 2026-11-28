import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 52,
    borderRadius: theme.BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  primary: {
    backgroundColor: theme.Colors.primary,
  },
  secondary: {
    backgroundColor: theme.Colors.secondary,
    borderWidth: 1,
    borderColor: theme.Colors.primary,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  title: {
    fontSize: theme.Typography.sizes.md,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  primaryTitle: {
    color: theme.Colors.white,
  },
  secondaryTitle: {
    color: theme.Colors.primary,
  },
  disabled: {
    opacity: 0.65,
  },
});
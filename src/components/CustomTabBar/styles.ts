import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.Colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.Colors.border,
    paddingVertical: 8,
    paddingHorizontal: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: theme.BorderRadius.md,
  },
  tabButtonActive: {
    backgroundColor: theme.Colors.primaryLight,
  },
  tabLabel: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '700',
    marginTop: 3,
  },
  tabLabelActive: {
    color: theme.Colors.primary,
  },
  tabLabelInactive: {
    color: theme.Colors.earthMedium,
  },
});
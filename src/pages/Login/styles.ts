import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: theme.Colors.bgScreen,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.Spacing.lg,
    paddingVertical: theme.Spacing.xl,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: theme.Spacing.lg,
  },
  logoBadge: {
    width: 88,
    height: 88,
    borderRadius: theme.BorderRadius.round,
    backgroundColor: theme.Colors.primaryLight,
    borderWidth: 2,
    borderColor: theme.Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  logo: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
    tintColor: theme.Colors.primary,
  },
  brandTitle: {
    fontSize: theme.Typography.sizes.xl,
    fontWeight: '800',
    color: theme.Colors.earthDark,
    letterSpacing: 0.4,
  },
  brandSubtitle: {
    fontSize: theme.Typography.sizes.sm,
    color: theme.Colors.earthMedium,
    marginTop: 4,
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: theme.Colors.surface,
    borderRadius: theme.BorderRadius.lg,
    padding: theme.Spacing.lg,
    borderWidth: 1,
    borderColor: theme.Colors.border,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  cardHeading: {
    fontSize: theme.Typography.sizes.lg,
    fontWeight: '700',
    color: theme.Colors.primaryDark,
    marginBottom: 12,
    textAlign: 'center',
  },
  credentialsHintBox: {
    marginTop: theme.Spacing.lg,
    padding: 12,
    borderRadius: theme.BorderRadius.md,
    backgroundColor: theme.Colors.primaryLight,
    borderWidth: 1,
    borderColor: theme.Colors.primary,
    alignItems: 'center',
  },
  hintTitle: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '700',
    color: theme.Colors.primaryDark,
    marginBottom: 2,
  },
  hintText: {
    fontSize: theme.Typography.sizes.xs,
    color: theme.Colors.earthDark,
  },
});
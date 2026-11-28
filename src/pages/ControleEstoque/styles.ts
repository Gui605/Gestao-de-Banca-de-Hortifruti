import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.Colors.bgScreen,
    paddingTop: 50,
  },
  header: {
    paddingHorizontal: theme.Spacing.lg,
    paddingBottom: theme.Spacing.sm,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: theme.Spacing.md,
  },
  primaryIcon: {
    color: theme.Colors.primary,
  },
  mutedIcon: {
    color: theme.Colors.earthMedium,
  },
  headerTitle: {
    fontSize: theme.Typography.sizes.lg,
    fontWeight: '800',
    color: theme.Colors.earthDark,
  },
  headerSubtitle: {
    fontSize: theme.Typography.sizes.sm,
    color: theme.Colors.earthMedium,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: theme.Spacing.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: theme.Colors.surface,
    borderRadius: theme.BorderRadius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: theme.Colors.border,
    alignItems: 'center',
  },
  summaryCardAlert: {
    backgroundColor: theme.Colors.secondaryLight,
    borderColor: theme.Colors.secondary,
  },
  summaryNumber: {
    fontSize: theme.Typography.sizes.lg,
    fontWeight: '800',
    color: theme.Colors.primary,
  },
  summaryNumberAlert: {
    color: theme.Colors.secondary,
  },
  summaryLabel: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '600',
    color: theme.Colors.earthDark,
    marginTop: 2,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 6,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: theme.BorderRadius.round,
    backgroundColor: theme.Colors.surface,
    borderWidth: 1,
    borderColor: theme.Colors.border,
    alignItems: 'center',
  },
  filterBtnActive: {
    backgroundColor: theme.Colors.primaryLight,
    borderColor: theme.Colors.primary,
  },
  filterBtnAlert: {
    backgroundColor: theme.Colors.secondaryLight,
    borderColor: theme.Colors.secondary,
  },
  filterText: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '600',
    color: theme.Colors.earthMedium,
  },
  filterTextActive: {
    color: theme.Colors.primaryDark,
    fontWeight: '700',
  },
  filterTextAlert: {
    color: theme.Colors.secondary,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: theme.Spacing.lg,
    paddingTop: theme.Spacing.sm,
    paddingBottom: theme.Spacing.xl,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: theme.Typography.sizes.md,
    fontWeight: '700',
    color: theme.Colors.earthDark,
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: theme.Typography.sizes.sm,
    color: theme.Colors.earthMedium,
    textAlign: 'center',
    marginTop: 4,
  },
});
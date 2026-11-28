import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: theme.Colors.bgScreen,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: theme.Spacing.lg,
    paddingTop: 52,
    paddingBottom: theme.Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.Spacing.lg,
    gap: 14,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: theme.BorderRadius.round,
    backgroundColor: theme.Colors.primaryLight,
    borderWidth: 1.5,
    borderColor: theme.Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconColor: {
    color: theme.Colors.primary,
  },
  headerTextGroup: {
    flex: 1,
  },
  headerTitle: {
    fontSize: theme.Typography.sizes.lg,
    fontWeight: '800',
    color: theme.Colors.earthDark,
  },
  headerSubtitle: {
    fontSize: theme.Typography.sizes.sm,
    color: theme.Colors.earthMedium,
    marginTop: 2,
  },
  formCard: {
    backgroundColor: theme.Colors.surface,
    borderRadius: theme.BorderRadius.lg,
    padding: theme.Spacing.lg,
    borderWidth: 1,
    borderColor: theme.Colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },
  sectionLabel: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '700',
    color: theme.Colors.earthMedium,
    marginTop: 8,
    marginBottom: 8,
    marginLeft: 4,
  },
  unitRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  unitChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.BorderRadius.round,
    borderWidth: 1,
    borderColor: theme.Colors.border,
    backgroundColor: theme.Colors.bgScreen,
  },
  unitChipSelected: {
    backgroundColor: theme.Colors.primaryLight,
    borderColor: theme.Colors.primary,
  },
  unitChipText: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '600',
    color: theme.Colors.earthMedium,
  },
  unitChipTextSelected: {
    color: theme.Colors.primaryDark,
    fontWeight: '700',
  },
});
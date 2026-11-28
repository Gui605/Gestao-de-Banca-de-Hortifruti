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
    backgroundColor: theme.Colors.secondaryLight,
    borderWidth: 1.5,
    borderColor: theme.Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryIcon: {
    color: theme.Colors.primary,
  },
  secondaryIcon: {
    color: theme.Colors.secondary,
  },
  mutedIcon: {
    color: theme.Colors.earthMedium,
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
    marginBottom: 6,
    marginLeft: 4,
  },
  dropdownTrigger: {
    width: '100%',
    minHeight: 54,
    borderWidth: 1.5,
    borderColor: theme.Colors.border,
    borderRadius: theme.BorderRadius.md,
    backgroundColor: theme.Colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 8,
  },
  dropdownTriggerActive: {
    borderColor: theme.Colors.secondary,
  },
  dropdownTextContainer: {
    flex: 1,
    paddingRight: 8,
  },
  placeholderText: {
    fontSize: theme.Typography.sizes.sm,
    color: theme.Colors.gray,
  },
  selectedName: {
    fontSize: theme.Typography.sizes.md,
    fontWeight: '700',
    color: theme.Colors.earthDark,
  },
  selectedStock: {
    fontSize: theme.Typography.sizes.xs,
    color: theme.Colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  dropdownList: {
    borderWidth: 1,
    borderColor: theme.Colors.border,
    borderRadius: theme.BorderRadius.md,
    backgroundColor: theme.Colors.bgScreen,
    marginBottom: 12,
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  dropdownItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: theme.Colors.border,
  },
  dropdownItemSelected: {
    backgroundColor: theme.Colors.primaryLight,
  },
  dropdownItemInfo: {
    flex: 1,
  },
  dropdownItemName: {
    fontSize: theme.Typography.sizes.sm,
    fontWeight: '700',
    color: theme.Colors.earthDark,
  },
  dropdownItemNameSelected: {
    color: theme.Colors.primaryDark,
  },
  dropdownItemStock: {
    fontSize: theme.Typography.sizes.xs,
    color: theme.Colors.earthMedium,
    marginTop: 2,
  },
  dropdownItemOutOfStock: {
    color: theme.Colors.danger,
    fontWeight: '600',
  },
  emptyDropdown: {
    padding: 16,
    alignItems: 'center',
  },
  emptyDropdownText: {
    fontSize: theme.Typography.sizes.xs,
    color: theme.Colors.earthMedium,
  },
  selectedBanner: {
    backgroundColor: theme.Colors.secondaryLight,
    borderRadius: theme.BorderRadius.sm,
    padding: 10,
    marginTop: 4,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: theme.Colors.secondary,
  },
  bannerLabel: {
    fontSize: theme.Typography.sizes.xs,
    color: theme.Colors.earthMedium,
  },
  bannerValue: {
    fontSize: theme.Typography.sizes.sm,
    fontWeight: '600',
    color: theme.Colors.earthDark,
    marginTop: 2,
  },
  bannerHighlight: {
    fontWeight: '800',
    color: theme.Colors.secondary,
  },
});
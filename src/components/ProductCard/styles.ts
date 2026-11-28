import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.Colors.surface,
    borderRadius: theme.BorderRadius.md,
    padding: theme.Spacing.md,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.Colors.border,
    borderLeftWidth: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  cardAvailable: {
    borderLeftColor: theme.Colors.primary,
  },
  cardLow: {
    borderLeftColor: theme.Colors.warning,
  },
  cardEmpty: {
    borderLeftColor: theme.Colors.danger,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  productName: {
    flex: 1,
    fontSize: theme.Typography.sizes.md,
    fontWeight: '700',
    color: theme.Colors.earthDark,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.BorderRadius.round,
    gap: 4,
  },
  statusAvailable: {
    backgroundColor: theme.Colors.primaryLight,
  },
  statusLow: {
    backgroundColor: theme.Colors.secondaryLight,
  },
  statusEmpty: {
    backgroundColor: theme.Colors.dangerLight,
  },
  statusText: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '700',
  },
  statusAvailableText: {
    color: theme.Colors.primary,
  },
  statusLowText: {
    color: theme.Colors.warning,
  },
  statusEmptyText: {
    color: theme.Colors.danger,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: theme.Colors.bgScreen,
    paddingTop: 10,
  },
  infoBlock: {
    flex: 1,
  },
  infoBlockRight: {
    alignItems: 'flex-end',
  },
  infoLabel: {
    fontSize: theme.Typography.sizes.xs,
    color: theme.Colors.earthMedium,
    marginBottom: 2,
  },
  priceValue: {
    fontSize: theme.Typography.sizes.md,
    fontWeight: '700',
    color: theme.Colors.primary,
  },
  unitText: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '500',
    color: theme.Colors.earthMedium,
  },
  quantityValue: {
    fontSize: theme.Typography.sizes.md,
    fontWeight: '800',
    color: theme.Colors.earthDark,
  },
  quantityLow: {
    color: theme.Colors.warning,
  },
  quantityEmpty: {
    color: theme.Colors.danger,
  },
});
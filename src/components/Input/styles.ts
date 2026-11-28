import { StyleSheet } from 'react-native';
import { theme } from '../../global/themes';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginVertical: 10,
    position: 'relative',
  },
  labelBadge: {
    position: 'absolute',
    top: -9,
    left: 14,
    backgroundColor: theme.Colors.surface,
    paddingHorizontal: 6,
    borderRadius: 4,
    zIndex: 2,
  },
  labelText: {
    fontSize: theme.Typography.sizes.xs,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  labelTextDefault: {
    color: theme.Colors.earthMedium,
  },
  labelTextFocused: {
    color: theme.Colors.primary,
  },
  labelTextError: {
    color: theme.Colors.danger,
  },
  inputBox: {
    width: '100%',
    height: 52,
    borderWidth: 1.5,
    borderRadius: theme.BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    backgroundColor: theme.Colors.surface,
  },
  inputBoxFocused: {
    borderColor: theme.Colors.primary,
  },
  inputBoxError: {
    borderColor: theme.Colors.danger,
  },
  textInput: {
    flex: 1,
    height: '100%',
    fontSize: theme.Typography.sizes.md,
    color: theme.Colors.earthDark,
  },
  iconLeft: {
    marginRight: 10,
  },
  iconRight: {
    marginLeft: 8,
  },
  errorText: {
    marginTop: 4,
    marginLeft: 6,
    fontSize: theme.Typography.sizes.xs,
    color: theme.Colors.danger,
    fontWeight: '500',
  },
});
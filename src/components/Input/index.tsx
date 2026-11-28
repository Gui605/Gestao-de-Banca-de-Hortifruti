import React, { forwardRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
} from 'react-native';
import {
  MaterialIcons,
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
  Octicons,
} from '@expo/vector-icons';
import { theme } from '../../global/themes';
import { styles } from './styles';

type IconComponent =
  | React.ComponentType<React.ComponentProps<typeof MaterialIcons>>
  | React.ComponentType<React.ComponentProps<typeof FontAwesome>>
  | React.ComponentType<React.ComponentProps<typeof Ionicons>>
  | React.ComponentType<React.ComponentProps<typeof MaterialCommunityIcons>>
  | React.ComponentType<React.ComponentProps<typeof Octicons>>;

export interface InputProps extends TextInputProps {
  label?: string;
  errorMessage?: string;
  IconLeft?: IconComponent;
  IconRight?: IconComponent;
  iconLeftName?: string;
  iconRightName?: string;
  onIconLeftPress?: () => void;
  onIconRightPress?: () => void;
}

export const Input = forwardRef<TextInput, InputProps>((props, ref) => {
  const {
    label,
    errorMessage,
    IconLeft,
    IconRight,
    iconLeftName,
    iconRightName,
    onIconLeftPress,
    onIconRightPress,
    onFocus,
    onBlur,
    ...rest
  } = props;

  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      {label && (
        <View style={styles.labelBadge}>
          <Text
            style={[
              styles.labelText,
              errorMessage
                ? styles.labelTextError
                : isFocused
                ? styles.labelTextFocused
                : styles.labelTextDefault,
            ]}
          >
            {label}
          </Text>
        </View>
      )}

      <View
        style={[
          styles.inputBox,
          isFocused && styles.inputBoxFocused,
          errorMessage && styles.inputBoxError,
        ]}
      >
        {IconLeft && iconLeftName && (
          <TouchableOpacity
            onPress={onIconLeftPress}
            disabled={!onIconLeftPress}
            style={styles.iconLeft}
          >
            <IconLeft
              name={iconLeftName as any}
              size={20}
              color={isFocused ? theme.Colors.primary : theme.Colors.earthMedium}
            />
          </TouchableOpacity>
        )}

        <TextInput
          ref={ref}
          style={styles.textInput}
          placeholderTextColor={theme.Colors.gray}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />

        {IconRight && iconRightName && (
          <TouchableOpacity
            onPress={onIconRightPress}
            disabled={!onIconRightPress}
            style={styles.iconRight}
          >
            <IconRight
              name={iconRightName as any}
              size={20}
              color={theme.Colors.earthMedium}
            />
          </TouchableOpacity>
        )}
      </View>

      {errorMessage ? (
        <Text style={styles.errorText}>{errorMessage}</Text>
      ) : null}
    </View>
  );
});
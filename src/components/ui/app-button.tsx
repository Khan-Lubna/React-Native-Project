import type { LucideIcon } from 'lucide-react-native';
import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, fonts, radius } from '@/constants/theme';

type AppButtonVariant = 'primary' | 'secondary';

interface AppButtonProps {
  label?: string;
  icon?: LucideIcon;
  onPress?: () => void;
  variant?: AppButtonVariant;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Matches the web's shadcn button: yellow primary, outlined yellow secondary. */
export function AppButton({
  label,
  icon: Icon,
  onPress,
  variant = 'primary',
  accessibilityLabel,
  style,
}: AppButtonProps) {
  const isPrimary = variant === 'primary';
  const contentColor = isPrimary ? colors.textBlack : colors.accentYellow;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        !label && styles.iconOnly,
        pressed && styles.pressed,
        style,
      ]}
    >
      {Icon ? <Icon size={22} color={contentColor} strokeWidth={2} /> : null}
      {label ? (
        <Text style={[styles.label, { color: contentColor }]}>{label}</Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: radius.md,
    paddingHorizontal: 16,
  },
  primary: {
    backgroundColor: colors.accentYellow,
  },
  secondary: {
    borderWidth: 1,
    borderColor: colors.accentYellow,
    backgroundColor: 'transparent',
  },
  iconOnly: {
    width: 48,
    paddingHorizontal: 0,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 24,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
});

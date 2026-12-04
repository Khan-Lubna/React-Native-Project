import type { LucideIcon } from 'lucide-react-native';
import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, radius } from '@/constants/theme';

type IconButtonVariant = 'overlay' | 'outline' | 'plain';

interface IconButtonProps {
  icon: LucideIcon;
  onPress?: () => void;
  accessibilityLabel: string;
  variant?: IconButtonVariant;
  size?: number;
  iconSize?: number;
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
}

const VARIANTS: Record<IconButtonVariant, ViewStyle> = {
  overlay: { backgroundColor: colors.scrim },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.accentYellow,
  },
  plain: { backgroundColor: 'transparent' },
};

/** Circular icon-only button used across the listing overlays and footer. */
export function IconButton({
  icon: Icon,
  onPress,
  accessibilityLabel,
  variant = 'overlay',
  size = 36,
  iconSize = 20,
  iconColor = colors.white,
  style,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        VARIANTS[variant],
        { width: size, height: size },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Icon size={iconSize} color={iconColor} strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.94 }],
  },
});

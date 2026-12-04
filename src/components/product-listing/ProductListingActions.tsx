import type { LucideIcon } from 'lucide-react-native';
import { Bookmark, Heart, Send } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, spacing } from '@/constants/theme';

interface ProductListingActionsProps {
  likes: number;
  saves: number;
  liked: boolean;
  saved: boolean;
  onLike: () => void;
  onSave: () => void;
  onShare: () => void;
}

interface ActionButtonProps {
  icon: LucideIcon;
  accessibilityLabel: string;
  onPress: () => void;
  count?: number;
  active?: boolean;
  activeColor?: string;
}

function ActionButton({
  icon: Icon,
  accessibilityLabel,
  onPress,
  count,
  active = false,
  activeColor = colors.white,
}: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.action, pressed && styles.pressed]}
    >
      <Icon
        size={28}
        color={active ? activeColor : colors.textWhite}
        fill={active ? activeColor : 'transparent'}
        strokeWidth={2}
      />
      {count !== undefined ? (
        <Text style={styles.count}>{count}</Text>
      ) : null}
    </Pressable>
  );
}

export default function ProductListingActions({
  likes,
  saves,
  liked,
  saved,
  onLike,
  onSave,
  onShare,
}: ProductListingActionsProps) {
  return (
    <View style={styles.container}>
      <ActionButton
        icon={Heart}
        accessibilityLabel={liked ? 'Unlike product' : 'Like product'}
        onPress={onLike}
        count={likes}
        active={liked}
        activeColor={colors.failure}
      />
      <ActionButton
        icon={Bookmark}
        accessibilityLabel={saved ? 'Remove from saved' : 'Save product'}
        onPress={onSave}
        count={saves}
        active={saved}
        activeColor={colors.white}
      />
      <ActionButton
        icon={Send}
        accessibilityLabel="Share product"
        onPress={onShare}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.xl,
  },
  action: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  pressed: {
    transform: [{ scale: 0.9 }],
    opacity: 0.8,
  },
  count: {
    color: colors.textWhite,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
  },
});

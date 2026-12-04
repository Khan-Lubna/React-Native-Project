import { Image } from 'expo-image';
import { ArrowLeft, Store } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components/ui/icon-button';
import { colors, fonts, radius, spacing } from '@/constants/theme';

interface ProductListingHeaderProps {
  shopName: string;
  shopIcon?: string;
  onBack?: () => void;
  onPressShop?: () => void;
}

export default function ProductListingHeader({
  shopName,
  shopIcon,
  onBack,
  onPressShop,
}: ProductListingHeaderProps) {
  const insets = useSafeAreaInsets();
  const [iconFailed, setIconFailed] = useState(false);

  const showFallback = !shopIcon || iconFailed;

  return (
    <View
      style={[styles.container, { paddingTop: insets.top + spacing.sm }]}
      pointerEvents="box-none"
    >
      <View style={styles.left} pointerEvents="box-none">
        {onBack ? (
          <IconButton
            icon={ArrowLeft}
            onPress={onBack}
            accessibilityLabel="Go back"
            style={styles.backButton}
          />
        ) : null}

        <View style={styles.avatar}>
          {showFallback ? (
            <Store size={16} color={colors.textWhite} strokeWidth={2} />
          ) : (
            <Image
              source={{ uri: shopIcon }}
              style={styles.avatarImage}
              contentFit="cover"
              onError={() => setIconFailed(true)}
              accessibilityLabel={`${shopName} logo`}
            />
          )}
        </View>

        <Pressable
          onPress={onPressShop}
          accessibilityRole="button"
          accessibilityLabel={`Open ${shopName}`}
          hitSlop={8}
        >
          {({ pressed }) => (
            <Text style={[styles.shopName, pressed && styles.shopNamePressed]}>
              {shopName}
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  backButton: {
    marginLeft: -spacing.xs,
    width: 36,
    height: 36,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  shopName: {
    color: colors.textWhite,
    fontFamily: fonts.medium,
    fontSize: 15,
    maxWidth: 220,
  },
  shopNamePressed: {
    textDecorationLine: 'underline',
    opacity: 0.85,
  },
});

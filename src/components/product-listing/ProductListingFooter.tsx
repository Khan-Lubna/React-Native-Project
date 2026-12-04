import { MessageCircle, ShoppingCart } from 'lucide-react-native';
import { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { IconButton } from '@/components/ui/icon-button';
import { colors, spacing } from '@/constants/theme';
import {
  OFFERING_TYPES,
  type BuyNowLink,
} from '@/lib/types/product';

import BuyNowPopup from './BuyNowPopup';

interface ProductListingFooterProps {
  offeringType?: string;
  buyNowLinks?: BuyNowLink[];
  showCart?: boolean;
  onBuyNow?: () => void;
  onAddToCart?: () => void;
}

export default function ProductListingFooter({
  offeringType,
  buyNowLinks,
  showCart = false,
  onBuyNow,
  onAddToCart,
}: ProductListingFooterProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const isService = offeringType === OFFERING_TYPES.SERVICE;

  const openLink = async (link: string) => {
    try {
      await Linking.openURL(link);
    } catch {
      // Ignore unsupported URLs; the static UI has no fallback screen yet.
    }
  };

  const handleContact = () => {
    if (!buyNowLinks?.length) {
      onBuyNow?.();
      return;
    }

    if (buyNowLinks.length === 1) {
      void openLink(buyNowLinks[0].link);
      return;
    }

    setContactOpen(true);
  };

  const handleSelect = (link: BuyNowLink) => {
    setContactOpen(false);
    void openLink(link.link);
  };

  return (
    <View style={styles.container}>
      <AppButton
        label={isService ? 'Book Now' : 'Buy Now'}
        onPress={onBuyNow}
        style={styles.primary}
        accessibilityLabel={isService ? 'Book now' : 'Buy now'}
      />

      {!isService && showCart ? (
        <IconButton
          icon={ShoppingCart}
          onPress={onAddToCart}
          accessibilityLabel="Add to cart"
          variant="outline"
          size={48}
          iconSize={24}
          iconColor={colors.accentYellow}
        />
      ) : null}

      <IconButton
        icon={MessageCircle}
        onPress={handleContact}
        accessibilityLabel="Contact seller"
        variant="outline"
        size={48}
        iconSize={22}
        iconColor={colors.accentYellow}
      />

      <BuyNowPopup
        visible={contactOpen}
        links={buyNowLinks ?? []}
        onClose={() => setContactOpen(false)}
        onSelect={handleSelect}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  primary: {
    flex: 1,
  },
});

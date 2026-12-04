import { ChevronUp } from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors, fonts, radius, spacing } from '@/constants/theme';
import type { ProductAdditionalInfo } from '@/lib/types/product';
import { formatPrice, stripHtml } from '@/lib/utils/format';
import {
  isProduct,
  translateQuantity,
  translateServiceLocation,
} from '@/lib/utils/quantity';

interface ProductListingCaptionProps {
  title: string;
  subtitle: string;
  price: string;
  description: string;
  offeringType?: string;
  additionalInfo?: ProductAdditionalInfo;
  selectedVariant: number;
  onSelectVariant: (index: number) => void;
}

interface DetailRowProps {
  label: string;
  value: string;
  emphasis?: boolean;
}

function DetailRow({ label, value, emphasis = false }: DetailRowProps) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text
        style={[styles.detailValue, emphasis && styles.detailValueEmphasis]}
        numberOfLines={2}
      >
        {value}
      </Text>
    </View>
  );
}

export default function ProductListingCaption({
  title,
  subtitle,
  price,
  description,
  offeringType,
  additionalInfo,
  selectedVariant,
  onSelectVariant,
}: ProductListingCaptionProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [expandedDescription, setExpandedDescription] = useState(false);

  const variants = additionalInfo?.variants ?? [];
  const currentVariant = variants[selectedVariant];
  const plainDescription = stripHtml(description);
  const canExpandDescription = plainDescription.length > 100;

  const variantPrice = currentVariant?.price;
  const displayPrice = variantPrice
    ? formatPrice(variantPrice)
    : formatPrice(price);

  const hasVariantDetails = Boolean(
    currentVariant &&
      (currentVariant.quantity ||
        currentVariant.dimensions ||
        currentVariant.sku ||
        currentVariant.duration ||
        currentVariant.location ||
        (currentVariant.options && currentVariant.options.length > 0)),
  );

  const hasGeneralDetails = Boolean(
    (variants.length === 0 && additionalInfo?.quantity) ||
      additionalInfo?.delivery ||
      additionalInfo?.rating,
  );

  const hasDetails = hasVariantDetails || hasGeneralDetails;

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <View style={styles.headingLeft}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
        <Text style={styles.price}>{displayPrice}</Text>
      </View>

      {plainDescription ? (
        <Pressable
          disabled={!canExpandDescription}
          onPress={() => setExpandedDescription((value) => !value)}
          accessibilityRole={canExpandDescription ? 'button' : undefined}
          accessibilityLabel={
            canExpandDescription
              ? expandedDescription
                ? 'Show less description'
                : 'Show full description'
              : undefined
          }
        >
          <Text
            style={styles.description}
            numberOfLines={expandedDescription ? undefined : 2}
          >
            {plainDescription}
          </Text>
        </Pressable>
      ) : null}

      {variants.length > 1 ? (
        <Pressable
          onPress={() => setShowDetails((value) => !value)}
          accessibilityRole="button"
          accessibilityLabel={showDetails ? 'Show less' : 'Show more'}
          style={styles.showMore}
          hitSlop={8}
        >
          <Text style={styles.showMoreText}>
            {showDetails ? 'Show less' : 'Show more'}
          </Text>
          <ChevronUp
            size={16}
            color="rgba(255,255,255,0.7)"
            style={{ transform: [{ rotate: showDetails ? '0deg' : '180deg' }] }}
          />
        </Pressable>
      ) : null}

      {showDetails && variants.length > 1 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {variants.map((variant, index) => {
            const selected = index === selectedVariant;
            return (
              <Pressable
                key={variant.uuid ?? `${variant.label}-${index}`}
                onPress={() => onSelectVariant(index)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[styles.chip, selected ? styles.chipSelected : styles.chipIdle]}
              >
                <Text
                  style={[
                    styles.chipText,
                    selected ? styles.chipTextSelected : styles.chipTextIdle,
                  ]}
                >
                  {variant.label ?? `Variant ${index + 1}`}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}

      {showDetails && hasDetails ? (
        <View style={styles.detailsCard}>
          {variants.length > 0 && hasVariantDetails ? (
            <>
              {currentVariant?.quantity ? (
                <DetailRow
                  label={isProduct(offeringType) ? 'Quantity' : 'Session'}
                  value={currentVariant.quantity}
                />
              ) : null}

              {currentVariant?.dimensions ? (
                <DetailRow label="Dimensions" value={currentVariant.dimensions} />
              ) : null}

              {currentVariant?.sku ? (
                <DetailRow label="SKU" value={currentVariant.sku} />
              ) : null}

              {currentVariant?.duration ? (
                <DetailRow label="Duration" value={currentVariant.duration} />
              ) : null}

              {currentVariant?.location ? (
                <DetailRow
                  label="Location"
                  value={translateServiceLocation(currentVariant.location)}
                />
              ) : null}

              {currentVariant?.options?.map((option, index) => {
                const [name, value] = option.split(': ');
                if (!name || !value) return null;
                return <DetailRow key={`${name}-${index}`} label={name} value={value} />;
              })}
            </>
          ) : null}

          {variants.length === 0 && additionalInfo?.quantity ? (
            <DetailRow
              label={isProduct(offeringType) ? 'Quantity' : 'Session'}
              value={translateQuantity(additionalInfo.quantity, offeringType)}
            />
          ) : null}

          {additionalInfo?.delivery ? (
            <DetailRow
              label="Delivery"
              value={additionalInfo.delivery}
              emphasis
            />
          ) : null}

          {additionalInfo?.rating ? (
            <DetailRow label="Rating" value={additionalInfo.rating} emphasis />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headingLeft: {
    flex: 1,
  },
  title: {
    color: colors.textWhite,
    fontFamily: fonts.semibold,
    fontSize: 20,
    lineHeight: 26,
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: colors.gray400,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  price: {
    color: colors.textWhite,
    fontFamily: fonts.semibold,
    fontSize: 24,
    lineHeight: 30,
  },
  description: {
    color: 'rgba(255,255,255,0.9)',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  showMore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
  },
  showMoreText: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  chipRow: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  chipSelected: {
    backgroundColor: colors.textWhite,
    borderColor: colors.textWhite,
  },
  chipIdle: {
    backgroundColor: colors.chip,
    borderColor: colors.chipBorder,
  },
  chipText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  chipTextSelected: {
    color: colors.textBlack,
  },
  chipTextIdle: {
    color: colors.textWhite,
  },
  detailsCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  detailLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  detailValue: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    flexShrink: 1,
    textAlign: 'right',
  },
  detailValueEmphasis: {
    color: colors.white,
  },
});

import {
  Camera,
  ChevronRight,
  Globe,
  MessageCircle,
  Users,
} from 'lucide-react-native';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '@/constants/theme';
import type { BuyNowLink } from '@/lib/types/product';

interface BuyNowPopupProps {
  visible: boolean;
  links: BuyNowLink[];
  onClose: () => void;
  onSelect: (link: BuyNowLink) => void;
}

function getIcon(type: string) {
  switch (type.toLowerCase()) {
    case 'whatsapp':
    case 'phone':
      return <MessageCircle size={20} color="#25D366" />;
    case 'instagram':
      return <Camera size={20} color="#E1306C" />;
    case 'facebook':
      return <Users size={20} color="#1877F2" />;
    case 'website':
    default:
      return <Globe size={20} color={colors.gray500} />;
  }
}

function extractDisplayText(type: string, link: string): string {
  switch (type.toLowerCase()) {
    case 'whatsapp':
    case 'phone': {
      const match = link.match(/wa\.me\/(\d+)/);
      return match ? `+${match[1]}` : type === 'phone' ? 'Phone' : 'WhatsApp';
    }
    case 'instagram': {
      const match = link.match(/instagram\.com\/([^/?]+)/);
      return match ? `@${match[1]}` : 'Instagram';
    }
    case 'facebook': {
      const match = link.match(/facebook\.com\/([^/?]+)/);
      return match ? match[1] : 'Facebook';
    }
    case 'website': {
      const match = link.match(/https?:\/\/([^/]+)/);
      return match ? match[1] : 'Website';
    }
    default:
      return type;
  }
}

/** Bottom sheet listing the seller's contact channels. */
export default function BuyNowPopup({
  visible,
  links,
  onClose,
  onSelect,
}: BuyNowPopupProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[
            styles.sheet,
            { paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.sm },
          ]}
          onPress={() => {
            // Prevent taps inside the sheet from closing it.
          }}
        >
          <View style={styles.handle} />
          <Text style={styles.title}>Contact seller</Text>
          <Text style={styles.subtitle}>Choose how you want to get in touch</Text>

          <View style={styles.list}>
            {links.map((link, index) => (
              <Pressable
                key={`${link.type}-${link.link}-${index}`}
                onPress={() => onSelect(link)}
                accessibilityRole="button"
                accessibilityLabel={`Contact on ${link.type}`}
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              >
                <View style={styles.iconWrap}>{getIcon(link.type)}</View>
                <Text style={styles.rowText}>
                  {extractDisplayText(link.type, link.link)}
                </Text>
                <ChevronRight size={18} color={colors.gray400} />
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.gray300,
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.textBlack,
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 24,
  },
  subtitle: {
    color: colors.gray500,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 18,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  list: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
  },
  rowPressed: {
    backgroundColor: '#f3f4f6',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
    color: colors.textBlack,
    fontFamily: fonts.medium,
    fontSize: 15,
  },
});

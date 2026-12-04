import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert } from 'react-native';

import ProductListing from '@/components/product-listing/ProductListing';
import { getDemoProduct } from '@/data/demo-product';

export default function ProductScreen() {
  const { uuid } = useLocalSearchParams<{ uuid?: string }>();
  const router = useRouter();
  const product = getDemoProduct(uuid);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/');
  };

  return (
    <ProductListing
      product={product}
      onBack={handleBack}
      onPressShop={() =>
        Alert.alert(product.shopName, 'Business profile screen coming soon.')
      }
      showCart
      onAddToCart={() =>
        Alert.alert('Added to cart', `${product.title} was added to your cart.`)
      }
      onBuyNow={() =>
        Alert.alert('Buy Now', 'Checkout flow will be connected here.')
      }
    />
  );
}

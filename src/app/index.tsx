import { Alert } from 'react-native';

import ProductFeed from '@/components/product-listing/ProductFeed';
import { demoProducts } from '@/data/demo-product';
import type { ProductListingData } from '@/lib/types/product';

/**
 * Buyer feed. Opens straight into the first listing; swipe up/down to move
 * between the demo products/services.
 */
export default function FeedScreen() {
  const handlePressShop = (product: ProductListingData) => {
    Alert.alert(product.shopName, 'Business profile screen coming soon.');
  };

  const handleAddToCart = (product: ProductListingData) => {
    Alert.alert('Added to cart', `${product.title} was added to your cart.`);
  };

  const handleBuyNow = (product: ProductListingData) => {
    Alert.alert(
      product.offering_type === 'service' ? 'Book Now' : 'Buy Now',
      'Checkout flow will be connected here.',
    );
  };

  return (
    <ProductFeed
      products={demoProducts}
      onPressShop={handlePressShop}
      onAddToCart={handleAddToCart}
      onBuyNow={handleBuyNow}
    />
  );
}

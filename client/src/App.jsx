import { useCallback, useEffect, useState } from 'react';
import {
  createOrder,
  createReview,
  fetchProducts,
  fetchReviews,
} from './api/storeApi';
import { AddReviewModal } from './components/AddReviewModal';
import { LoginModal, SignupModal } from './components/AuthModals';
import { CartModal } from './components/CartModal';
import { CheckoutModal } from './components/CheckoutModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrdersModal } from './components/OrdersModal';
import { ProductsSection } from './components/ProductsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ToastNotification } from './components/ToastNotification';
import { useCart } from './hooks/useCart';
import { useToast } from './hooks/useToast';

export default function App() {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  const {
    cart,
    itemCount,
    subtotal,
    tax,
    total,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const { toast, showToast, dismissToast } = useToast();

  // Load initial reviews on mount
  useEffect(() => {
    let cancelled = false;
    fetchReviews()
      .then((data) => {
        if (!cancelled) {
          setReviews(data);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          showToast(`Could not load reviews: ${error.message}`, 'error');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [showToast]);

  // Fetch products whenever category or search query changes
  useEffect(() => {
    let cancelled = false;
    setProductsLoading(true);

    const timer = setTimeout(() => {
      fetchProducts({ category: selectedCategory, search: searchQuery })
        .then((data) => {
          if (!cancelled) {
            setProducts(data);
          }
        })
        .catch((error) => {
          if (!cancelled) {
            showToast(`Could not load products: ${error.message}`, 'error');
          }
        })
        .finally(() => {
          if (!cancelled) {
            setProductsLoading(false);
          }
        });
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [selectedCategory, searchQuery, showToast]);

  const handleAddToCart = useCallback(
    (product) => {
      addItem(product);
      showToast(`Added ${product.name} to cart!`);
    },
    [addItem, showToast],
  );

  const handleRemoveFromCart = useCallback(
    (productId) => {
      removeItem(productId);
      showToast('Item removed from cart');
    },
    [removeItem, showToast],
  );

  const handleClearCart = useCallback(() => {
    clearCart();
    showToast('Cart cleared');
  }, [clearCart, showToast]);

  const handlePlaceOrder = useCallback(
    async (shippingInfo) => {
      try {
        await createOrder({
          ...shippingInfo,
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
        });
        clearCart();
        showToast(
          'Order placed successfully! Check your email for details.',
        );
        return true;
      } catch (error) {
        showToast(`Order could not be placed: ${error.message}`, 'error');
        return false;
      }
    },
    [cart, clearCart, showToast],
  );

  const handleSubmitReview = useCallback(
    async (reviewPayload) => {
      try {
        const created = await createReview(reviewPayload);
        setReviews((prev) => [created, ...prev]);
        showToast('Thank you for your feedback!');
        return true;
      } catch (error) {
        showToast(`Review could not be submitted: ${error.message}`, 'error');
        return false;
      }
    },
    [showToast],
  );

  const handleLogin = useCallback(
    (user) => {
      setCurrentUser(user);
      showToast(`Welcome back, ${user.name}!`);
    },
    [showToast],
  );

  const handleSignup = useCallback(
    (user) => {
      setCurrentUser(user);
      showToast(`Account created successfully! Welcome, ${user.name}.`);
    },
    [showToast],
  );

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    showToast('Logged out successfully');
  }, [showToast]);

  const handleOrderHistoryError = useCallback(
    (message) => {
      showToast(`Could not load orders: ${message}`, 'error');
    },
    [showToast],
  );

  return (
    <div className="app-shell">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentUser={currentUser}
        cartCount={itemCount}
        onOpenCart={() => setActiveModal('cart')}
        onOpenLogin={() => setActiveModal('login')}
        onOpenSignup={() => setActiveModal('signup')}
        onOpenOrders={() => setActiveModal('orders')}
        onLogout={handleLogout}
      />

      <HeroSection />

      <main className="container flex-grow-1">
        <ProductsSection
          products={products}
          loading={productsLoading}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
        />

        <ReviewsSection
          reviews={reviews}
          onOpenAddReview={() => setActiveModal('review')}
        />
      </main>

      <footer className="bg-dark text-light py-4 mt-auto">
        <div className="container text-center text-md-start">
          <div className="row gy-3 align-items-center">
            <div className="col-md-6">
              <h5 className="fw-bold mb-1 text-white">
                <i className="bi bi-bag-heart-fill me-2 text-primary" />
                NovaStore
              </h5>
              <p className="small text-muted mb-0">
                Providing standard shopping experience everywhere.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <span className="small text-muted">
                &copy; 2026 NovaStore. All rights reserved.
              </span>
            </div>
          </div>
        </div>
      </footer>

      <CartModal
        isOpen={activeModal === 'cart'}
        cart={cart}
        subtotal={subtotal}
        tax={tax}
        total={total}
        onClose={() => setActiveModal(null)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => setActiveModal('checkout')}
      />

      <CheckoutModal
        isOpen={activeModal === 'checkout'}
        total={total}
        currentUser={currentUser}
        onClose={() => setActiveModal(null)}
        onPlaceOrder={handlePlaceOrder}
      />

      <LoginModal
        isOpen={activeModal === 'login'}
        onClose={() => setActiveModal(null)}
        onLogin={handleLogin}
        onSwitchToSignup={() => setActiveModal('signup')}
      />

      <SignupModal
        isOpen={activeModal === 'signup'}
        onClose={() => setActiveModal(null)}
        onSignup={handleSignup}
        onSwitchToLogin={() => setActiveModal('login')}
      />

      <AddReviewModal
        isOpen={activeModal === 'review'}
        currentUser={currentUser}
        onClose={() => setActiveModal(null)}
        onSubmitReview={handleSubmitReview}
      />

      <OrdersModal
        isOpen={activeModal === 'orders'}
        onClose={() => setActiveModal(null)}
        onError={handleOrderHistoryError}
      />

      <ToastNotification toast={toast} onDismiss={dismissToast} />
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { CartDrawer } from './components/CartDrawer';
import { CoaModal } from './components/CoaModal';
import { ContactModal } from './components/ContactModal';
import { BestSellersSection } from './components/sections/BestSellersSection';
import { BundleSection } from './components/sections/BundleSection';
import { CategoriesSection } from './components/sections/CategoriesSection';
import { CoaSection } from './components/sections/CoaSection';
import { FaqSection } from './components/sections/FaqSection';
import { Footer } from './components/sections/Footer';
import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { QualitySection } from './components/sections/QualitySection';
import { StatsSection } from './components/sections/StatsSection';
import { TrustBar } from './components/sections/TrustBar';
import {
  BEST_SELLERS,
  DEFAULT_OPEN_FAQ_ID,
  FAQ_ITEMS,
  HERO_DATA,
  INITIAL_CART_ITEMS,
  PRODUCTS,
  type BestSellerTab,
  type BundleTier,
  type CartItem,
  type Product,
} from './data/catalog';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<BestSellerTab | 'Lab supplies'>('All');
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([DEFAULT_OPEN_FAQ_ID]);
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [recentAddedId, setRecentAddedId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCoaOpen, setIsCoaOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeBundleTier, setActiveBundleTier] = useState<BundleTier | null>(null);
  const recentTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (recentTimerRef.current !== null) {
        window.clearTimeout(recentTimerRef.current);
      }
    };
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query !== '') {
      return PRODUCTS.filter((product) =>
        [
          product.name,
          product.category,
          product.subtitle,
          product.slug,
          product.dosage,
        ].some((field) => field.toLowerCase().includes(query)),
      );
    }

    if (activeTab !== 'All') {
      return PRODUCTS.filter((product) => product.category === activeTab);
    }

    if (showAllProducts) {
      return PRODUCTS;
    }

    return BEST_SELLERS;
  }, [searchQuery, activeTab, showAllProducts]);

  const handleSelectCategory = (tab: BestSellerTab | 'Lab supplies') => {
    setActiveTab(tab);
    setSearchQuery('');
    setShowAllProducts(false);
    scrollToSection('best-sellers');
  };

  const handleTabChange = (tab: BestSellerTab) => {
    setActiveTab(tab);
    setSearchQuery('');
    setShowAllProducts(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleSelectSearchResult = (product: Product) => {
    setActiveTab('All');
    setShowAllProducts(false);
    setSearchQuery(product.name);
    scrollToSection('best-sellers');
  };

  const handleToggleShowAll = () => {
    setShowAllProducts((prev) => {
      const next = !prev;
      if (next) {
        setActiveTab('All');
        setSearchQuery('');
      }
      return next;
    });
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id,
      );
      if (existingIndex === -1) {
        return [...prev, { product, quantity: 1 }];
      }
      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });

    setRecentAddedId(product.id);
    if (recentTimerRef.current !== null) {
      window.clearTimeout(recentTimerRef.current);
    }
    recentTimerRef.current = window.setTimeout(() => {
      setRecentAddedId((current) => (current === product.id ? null : current));
    }, 1800);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleAllFaqs = () => {
    setOpenFaqIds((prev) =>
      prev.length === FAQ_ITEMS.length ? [] : FAQ_ITEMS.map((item) => item.id),
    );
  };

  const handleStartBundle = (tier: BundleTier) => {
    setActiveBundleTier(tier);
    setActiveTab('All');
    setSearchQuery('');
    setShowAllProducts(false);
    scrollToSection('best-sellers');
  };

  const handleBrowseCatalogue = () => {
    setActiveTab('All');
    setSearchQuery('');
    setShowAllProducts(false);
    scrollToSection('best-sellers');
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#0b1b3a]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onAccountClick={() => setIsAccountOpen(true)}
        onContactClick={() => setIsContactOpen(true)}
        activeCategory={activeTab}
        onSelectCategory={handleSelectCategory}
        onAddToCart={handleAddToCart}
        onSelectSearchResult={handleSelectSearchResult}
      />

      <main>
        <HeroSection
          onAddToCart={handleAddToCart}
          isFeaturedAdded={recentAddedId === HERO_DATA.featuredProduct.id}
          onBrowseCatalogue={() => {
            setActiveTab('All');
            setSearchQuery('');
            setShowAllProducts(false);
          }}
        />
        <TrustBar />
        <CategoriesSection onSelectCategory={handleSelectCategory} />
        <BestSellersSection
          products={visibleProducts}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          showAllProducts={showAllProducts}
          onToggleShowAll={handleToggleShowAll}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onAddToCart={handleAddToCart}
          recentAddedId={recentAddedId}
          activeBundleTier={activeBundleTier}
          cartCount={cartCount}
          onDismissBundle={() => setActiveBundleTier(null)}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <QualitySection />
        <CoaSection onOpenCoa={() => setIsCoaOpen(true)} />
        <StatsSection />
        <BundleSection onStartBundle={handleStartBundle} />
        <FaqSection
          openFaqIds={openFaqIds}
          onToggleFaq={handleToggleFaq}
          onViewAllFaqs={handleToggleAllFaqs}
          onContactClick={() => setIsContactOpen(true)}
        />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onContactClick={() => setIsContactOpen(true)}
        onTrackOrderClick={() => setIsAccountOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onBrowseCatalogue={handleBrowseCatalogue}
      />

      <CoaModal
        isOpen={isCoaOpen}
        onClose={() => setIsCoaOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

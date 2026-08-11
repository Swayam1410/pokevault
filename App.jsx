import React, { useState, useEffect } from 'react';

import { fetchLivePokemonCards } from './services/pokemonApi.js';
import { INITIAL_USER_BINDER } from './data/mockCards.js';
import { loadSavedBinder, saveBinderToCloud, loadSavedWallet, saveWalletToCloud } from './services/cloudStorage.js';
import { playCardClick, playBuySound, playTradeSubmit } from './utils/sfx.js';

import { Navbar } from './components/Navbar.jsx';
import { Marketplace } from './components/Marketplace.jsx';
import { TradeCenter } from './components/TradeCenter.jsx';
import { MyBinder } from './components/MyBinder.jsx';
import { CardInspectorModal } from './components/CardInspectorModal.jsx';
import { SellStudioModal } from './components/SellStudioModal.jsx';
import { CartModal } from './components/CartModal.jsx';

export function App() {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedSet, setSelectedSet] = useState('All');
  const [sortBy, setSortBy] = useState('price-desc');
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(15000);

  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // User State with Persistent Cloud Storage Integration
  const [binder, setBinder] = useState(() => loadSavedBinder(INITIAL_USER_BINDER));
  const [walletBalance, setWalletBalance] = useState(() => loadSavedWallet(500.00));
  const [cartItems, setCartItems] = useState([]);
  const [activeTrades, setActiveTrades] = useState([]);

  // Active Trade Target & Modals
  const [targetTradeCard, setTargetTradeCard] = useState(null);
  const [inspectedCard, setInspectedCard] = useState(null);
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);

  // Toast Notifications & Particle Ripples
  const [toasts, setToasts] = useState([]);
  const [ripples, setRipples] = useState([]);

  // Sync binder & wallet balance to persistent cloud storage
  useEffect(() => {
    saveBinderToCloud(binder);
  }, [binder]);

  useEffect(() => {
    saveWalletToCloud(walletBalance);
  }, [walletBalance]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Global Magnetic Click Listener with Sound Effects & Particles
  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Play crisp UI click sound
      playCardClick();

      // Respect prefers-reduced-motion for visual particles
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const rippleId = Date.now() + Math.random();
      const x = e.clientX;
      const y = e.clientY;

      setRipples(prev => [...prev, { id: rippleId, x, y }]);
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== rippleId));
      }, 500);
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  // Fetch Cards when filters, page or query change
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const timer = setTimeout(() => {
      fetchLivePokemonCards(searchQuery, selectedCategory, selectedType, page, selectedSet)
        .then(result => {
          if (!isMounted) return;
          let fetchedCards = result.cards || [];
          let sorted = [...fetchedCards];
          if (sortBy === 'price-desc') sorted.sort((a, b) => (b.marketPrice || 0) - (a.marketPrice || 0));
          else if (sortBy === 'price-asc') sorted.sort((a, b) => (a.marketPrice || 0) - (b.marketPrice || 0));
          else if (sortBy === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
          
          setCards(sorted);
          setTotalCount(result.totalCount || 15000);
          setIsLoading(false);
          if (window.lucide) window.lucide.createIcons();
        })
        .catch(err => {
          console.error(err);
          if (isMounted) setIsLoading(false);
        });
    }, 300);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [searchQuery, selectedCategory, selectedType, selectedSet, page, sortBy]);

  // Re-initialize Lucide Icons after render
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

  // Actions
  const handleInspect = (card) => {
    setInspectedCard(card);
  };

  const handleBuy = (card) => {
    if (cartItems.some(c => c.id === card.id)) {
      addToast(`"${card.name}" is already in your cart!`, 'info');
    } else {
      playBuySound();
      setCartItems([...cartItems, card]);
      addToast(`Added "${card.name}" to cart!`);
    }
  };

  const handleTradeTrigger = (card) => {
    setTargetTradeCard(card);
    setActiveTab('trade');
    addToast(`Selected "${card.name}" for trade target in Trade Hub!`);
  };

  const handleListCard = (newCard) => {
    setCards([newCard, ...cards]);
    setBinder([{
      id: newCard.id + '-user',
      cardId: newCard.id,
      name: newCard.name,
      rarity: newCard.rarity,
      marketPrice: newCard.marketPrice,
      images: newCard.images,
      condition: newCard.condition,
      isForTrade: newCard.isForTrade,
      isForSale: true
    }, ...binder]);
    addToast(`Listed "${newCard.name}" for $${newCard.marketPrice.toFixed(2)} on PokéVault!`);
  };

  const handleCheckout = (amount) => {
    if (walletBalance >= amount) {
      playBuySound();
      setWalletBalance(prev => prev - amount);
      const newBinderItems = cartItems.map(item => ({
        id: item.id + '-bought-' + Date.now(),
        cardId: item.id,
        name: item.name,
        rarity: item.rarity,
        marketPrice: item.marketPrice,
        images: item.images,
        condition: 'Near Mint',
        isForTrade: true,
        isForSale: false
      }));
      setBinder([...binder, ...newBinderItems]);
      setCartItems([]);
      addToast(`Success! Purchased ${cartItems.length} cards for $${amount.toFixed(2)}.`);
    }
  };

  const handleSubmitTrade = (tradeObj) => {
    playTradeSubmit();
    setActiveTrades([tradeObj, ...activeTrades]);
    addToast(`Trade proposal submitted for ${tradeObj.targetCard.name}!`);
  };

  const handleCancelTrade = (tradeId) => {
    setActiveTrades(activeTrades.filter(t => t.id !== tradeId));
    addToast(`Trade proposal cancelled.`);
  };

  const handleRemoveFromBinder = (binderId) => {
    setBinder(binder.filter(c => c.id !== binderId));
    addToast(`Removed item from your binder.`);
  };

  const handleToggleTradeStatus = (binderId) => {
    setBinder(binder.map(c => c.id === binderId ? { ...c, isForTrade: !c.isForTrade } : c));
  };

  return (
    <div>
      {/* Dynamic Cursor Click Ripples (pointer-events: none) */}
      {ripples.map(r => (
        <div
          key={r.id}
          className="click-ripple"
          style={{
            left: `${r.x - 20}px`,
            top: `${r.y - 20}px`,
            width: '40px',
            height: '40px'
          }}
        />
      ))}

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={(q) => { setSearchQuery(q); setPage(1); }}
        cartCount={cartItems.length}
        walletBalance={walletBalance}
        openSellModal={() => setIsSellModalOpen(true)}
        openCart={() => setIsCartModalOpen(true)}
      />

      {activeTab === 'marketplace' && (
        <Marketplace
          cards={cards}
          totalCount={totalCount}
          page={page}
          setPage={setPage}
          isLoading={isLoading}
          onInspect={handleInspect}
          onBuy={handleBuy}
          onTrade={handleTradeTrigger}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedSet={selectedSet}
          setSelectedSet={setSelectedSet}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
      )}

      {activeTab === 'trade' && (
        <TradeCenter
          binder={binder}
          targetTradeCard={targetTradeCard}
          onClearTarget={() => setTargetTradeCard(null)}
          onSubmitTrade={handleSubmitTrade}
          activeTrades={activeTrades}
          onCancelTrade={handleCancelTrade}
        />
      )}

      {activeTab === 'binder' && (
        <MyBinder
          binder={binder}
          onRemoveFromBinder={handleRemoveFromBinder}
          onToggleTradeStatus={handleToggleTradeStatus}
        />
      )}

      {/* Inspector Modal with Amazon/Flipkart Recommendations */}
      <CardInspectorModal
        card={inspectedCard}
        allCards={cards}
        onClose={() => setInspectedCard(null)}
        onBuy={handleBuy}
        onTrade={handleTradeTrigger}
      />

      {/* Sell Studio Modal */}
      <SellStudioModal
        isOpen={isSellModalOpen}
        onClose={() => setIsSellModalOpen(false)}
        onListCard={handleListCard}
      />

      {/* Cart Modal */}
      <CartModal
        isOpen={isCartModalOpen}
        onClose={() => setIsCartModalOpen(false)}
        cartItems={cartItems}
        onRemoveFromCart={(id) => setCartItems(cartItems.filter(c => c.id !== id))}
        walletBalance={walletBalance}
        onCheckout={handleCheckout}
      />

      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast-item">
            <i data-lucide="check-circle-2" style={{ color: 'var(--accent-yellow)', width: '18px', height: '18px' }}></i>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

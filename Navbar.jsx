import React, { useState, useEffect } from 'react';

export function Navbar({ activeTab, setActiveTab, searchQuery, setSearchQuery, cartCount, walletBalance, openSellModal, openCart }) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header if near top of page
      if (currentScrollY < 60) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling DOWN -> Hide header smoothly
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling UP -> Reappear header smoothly
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div className={`navbar-wrapper ${!isVisible ? 'nav-hidden' : ''}`}>
      <div className="container">
        <nav className="navbar">
          {/* Top Row: Brand & Actions */}
          <div className="navbar-top-row">
            <div className="brand-logo" onClick={() => setActiveTab('marketplace')}>
              <span className="brand-text">Poké<span className="brand-tag">Vault</span></span>
            </div>

            <div className="nav-actions">
              <button className="btn-sell-trigger" onClick={openSellModal}>
                <i data-lucide="plus-circle" style={{ width: '15px', height: '15px' }}></i>
                Sell Card
              </button>

              <div className="wallet-badge" title="Virtual Wallet Balance">
                <i data-lucide="wallet" style={{ width: '15px', height: '15px' }}></i>
                ${walletBalance.toFixed(2)}
              </div>

              <button className="cart-trigger-btn" onClick={openCart} title="Shopping Cart">
                <i data-lucide="shopping-bag" style={{ width: '18px', height: '18px' }}></i>
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="nav-search-wrap">
            <i data-lucide="search" className="nav-search-icon" style={{ width: '15px', height: '15px' }}></i>
            <input
              type="text"
              className="nav-search-input"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Mobile-Friendly Touch Nav Links */}
          <div className="nav-links">
            <button
              className={`nav-btn ${activeTab === 'marketplace' ? 'active' : ''}`}
              onClick={() => setActiveTab('marketplace')}
            >
              <i data-lucide="store" style={{ width: '15px', height: '15px' }}></i>
              Marketplace
            </button>
            <button
              className={`nav-btn ${activeTab === 'trade' ? 'active' : ''}`}
              onClick={() => setActiveTab('trade')}
            >
              <i data-lucide="repeat" style={{ width: '15px', height: '15px' }}></i>
              Trade Hub
            </button>
            <button
              className={`nav-btn ${activeTab === 'binder' ? 'active' : ''}`}
              onClick={() => setActiveTab('binder')}
            >
              <i data-lucide="book-open" style={{ width: '15px', height: '15px' }}></i>
              My Binder
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}

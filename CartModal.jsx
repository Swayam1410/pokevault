import React from 'react';

export function CartModal({ isOpen, onClose, cartItems, onRemoveFromCart, walletBalance, onCheckout }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.marketPrice || 0), 0);
  const isBalanceEnough = walletBalance >= subtotal;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-glass-container" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ color: '#fff', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <i data-lucide="shopping-bag" style={{ color: 'var(--accent-yellow)' }}></i>
            Shopping Cart ({cartItems.length})
          </h3>
          <button className="modal-close-btn" onClick={onClose}>
            <i data-lucide="x" style={{ width: '18px', height: '18px' }}></i>
          </button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 0', color: 'var(--text-muted)' }}>
              <i data-lucide="shopping-cart" style={{ width: '40px', height: '40px', color: 'var(--text-dim)' }}></i>
              <p style={{ marginTop: '0.8rem' }}>Your shopping cart is empty.</p>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxHeight: '320px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {cartItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <img src={item.images?.small || item.images?.large} alt={item.name} style={{ width: '48px', height: '65px', borderRadius: '6px', objectFit: 'cover' }} />
                      <div>
                        <h4 style={{ color: '#fff', fontSize: '0.9rem' }}>{item.name}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.set?.name || 'Scarlet & Violet'}</span>
                        <div style={{ color: 'var(--accent-yellow)', fontWeight: '800', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                          ${(item.marketPrice || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', padding: '0.4rem' }}
                    >
                      <i data-lucide="trash-2" style={{ width: '16px', height: '16px' }}></i>
                    </button>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <span>Subtotal</span>
                  <span style={{ color: '#fff', fontWeight: '700' }}>${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <span>Virtual Wallet Balance</span>
                  <span style={{ color: isBalanceEnough ? 'var(--accent-green)' : 'var(--accent-rose)', fontWeight: '700' }}>
                    ${walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                {!isBalanceEnough && (
                  <div style={{ background: 'rgba(255,42,109,0.15)', border: '1px solid var(--accent-rose)', color: 'var(--accent-rose)', padding: '0.6rem', borderRadius: '8px', fontSize: '0.8rem', textAlign: 'center', marginBottom: '1rem' }}>
                    Insufficient wallet balance for this purchase.
                  </div>
                )}

                <button
                  className="btn-submit-trade"
                  disabled={!isBalanceEnough || cartItems.length === 0}
                  onClick={() => { onCheckout(subtotal); onClose(); }}
                >
                  <i data-lucide="check-circle" style={{ width: '18px', height: '18px' }}></i>
                  Checkout & Purchase Cards
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

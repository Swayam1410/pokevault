import React from 'react';

export function MyBinder({ binder, onRemoveFromBinder, onToggleTradeStatus }) {
  const totalValue = binder.reduce((sum, card) => sum + (card.marketPrice || 0), 0);
  const secretRaresCount = binder.filter(c => (c.rarity || '').toLowerCase().includes('secret') || (c.rarity || '').toLowerCase().includes('special')).length;

  return (
    <main className="container" style={{ paddingBottom: '4rem' }}>
      {/* Portfolio Header Banner */}
      <section style={{ margin: '2rem 0', background: 'linear-gradient(135deg, rgba(25,32,48,0.8) 0%, rgba(13,17,26,0.9) 100%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-yellow)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            PERSONAL PORTFOLIO
          </span>
          <h2 style={{ fontSize: '2.2rem', color: '#fff', margin: '0.3rem 0' }}>
            My PokéBinder Collection
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>Manage your personal inventory, toggle items for trade/sale, and track total portfolio value.</p>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', background: 'rgba(10,13,20,0.8)', padding: '1rem 1.5rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Portfolio Valuation</span>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--accent-yellow)', fontFamily: 'var(--font-heading)' }}>
              ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
          </div>
          <div style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '1.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Cards Owned</span>
            <h3 style={{ fontSize: '1.8rem', color: '#fff', fontFamily: 'var(--font-heading)' }}>
              {binder.length}
            </h3>
          </div>
          <div style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '1.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>High Tier Rares</span>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--accent-green)', fontFamily: 'var(--font-heading)' }}>
              {secretRaresCount}
            </h3>
          </div>
        </div>
      </section>

      {/* Binder Cards Grid */}
      {binder.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', background: 'rgba(16,20,30,0.6)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <i data-lucide="book-open" style={{ width: '48px', height: '48px', color: 'var(--text-dim)' }}></i>
          <h3 style={{ marginTop: '1rem', color: '#fff' }}>Your Binder is empty</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Buy cards from the Marketplace or add listings to populate your portfolio!</p>
        </div>
      ) : (
        <section className="cards-grid">
          {binder.map(card => (
            <div key={card.id} className="poke-card-container">
              <div className="poke-card-art-wrap">
                <span className="rarity-pill rarity-secret">{card.rarity}</span>
                <img src={card.images?.large || card.images?.small} alt={card.name} className="poke-card-art" />
              </div>

              <div className="poke-card-info">
                <div className="poke-card-header">
                  <h4 className="poke-card-name">{card.name}</h4>
                  <div className="poke-card-meta">
                    <span>Condition: <strong style={{ color: '#fff' }}>{card.condition || 'Near Mint'}</strong></span>
                  </div>
                </div>

                <div className="poke-card-pricing">
                  <div className="price-box">
                    <span className="price-label">Market Value</span>
                    <span className="price-amount">${(card.marketPrice || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>

                <div style={{ marginTop: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <button
                    onClick={() => onToggleTradeStatus(card.id)}
                    style={{
                      background: card.isForTrade ? 'rgba(5,255,161,0.15)' : 'rgba(255,255,255,0.05)',
                      border: card.isForTrade ? '1px solid var(--accent-green)' : '1px solid rgba(255,255,255,0.1)',
                      color: card.isForTrade ? 'var(--accent-green)' : 'var(--text-muted)',
                      padding: '0.4rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {card.isForTrade ? '✓ Open to Trade' : '+ Mark for Trade'}
                  </button>

                  <button
                    onClick={() => onRemoveFromBinder(card.id)}
                    style={{
                      background: 'rgba(255,42,109,0.1)',
                      border: '1px solid rgba(255,42,109,0.2)',
                      color: 'var(--accent-rose)',
                      padding: '0.35rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    Remove from Binder
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

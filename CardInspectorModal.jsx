import React from 'react';
import { getRecommendedCards } from '../utils/recommendations.js';

export function CardInspectorModal({ card, allCards = [], onClose, onBuy, onTrade }) {
  if (!card) return null;

  const price = card.marketPrice || 25.00;
  const tcgPrices = card.tcgplayer?.prices || {};
  
  let lowPrice = price * 0.85;
  let midPrice = price;
  let highPrice = price * 1.35;
  let marketPrice = price;

  for (const k in tcgPrices) {
    if (tcgPrices[k]) {
      if (tcgPrices[k].low) lowPrice = tcgPrices[k].low;
      if (tcgPrices[k].mid) midPrice = tcgPrices[k].mid;
      if (tcgPrices[k].high) highPrice = tcgPrices[k].high;
      if (tcgPrices[k].market) marketPrice = tcgPrices[k].market;
      break;
    }
  }

  // Get Amazon/Flipkart style recommended cards based on type & value
  const recommendations = getRecommendedCards(allCards, card);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-glass-container" style={{ maxWidth: '880px', padding: '0' }} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header" style={{ padding: '1rem 1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="rarity-badge" style={{ position: 'static' }}>{card.rarity || 'Special'}</span>
            <div>
              <h2 style={{ fontSize: '1.2rem', color: '#fff', margin: 0 }}>{card.name}</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {card.set?.name || 'Scarlet & Violet'} • #{card.number || '1'}
              </span>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <i data-lucide="x" style={{ width: '18px', height: '18px' }}></i>
          </button>
        </div>

        {/* Modal Content Layout (Mobile Responsive Stacked Grid) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', padding: '1.2rem' }}>
          {/* Left Column: Artwork & Artist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', alignItems: 'center' }}>
            <div style={{ width: '100%', maxWidth: '280px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#000' }}>
              <img
                src={card.images?.large || card.images?.small}
                alt={card.name}
                style={{ width: '100%', display: 'block', height: 'auto' }}
              />
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Artist: <strong style={{ color: '#fff' }}>{card.artist || 'Pokémon TCG Artist'}</strong>
            </div>
          </div>

          {/* Right Column: Spaced & Organized Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {/* Section 1: Card Attributes Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0.5rem',
              background: '#070709',
              padding: '0.8rem',
              borderRadius: '12px',
              border: '1px solid var(--border-color)'
            }}>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: '700' }}>HP</span>
                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#fff' }}>{card.hp ? `${card.hp} HP` : 'N/A'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: '700' }}>Type</span>
                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#fff' }}>{card.types?.[0] || 'Trainer'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: '700' }}>Stage</span>
                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#fff' }}>{card.subtypes?.[0] || 'Basic'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: '700' }}>Retreat</span>
                <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#fff' }}>{card.convertedRetreatCost ?? 1}</div>
              </div>
            </div>

            {/* Section 2: Attacks & Abilities */}
            {card.attacks && card.attacks.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Attacks & Abilities</h4>
                {card.attacks.map((attack, idx) => (
                  <div key={idx} style={{ background: '#070709', padding: '0.8rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#fff' }}>{attack.name}</span>
                      <span style={{ fontSize: '1rem', fontWeight: '900', color: '#fff' }} className="price-text">{attack.damage || ''}</span>
                    </div>
                    {attack.text && (
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{attack.text}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Section 3: Live TCGPlayer Market Valuation Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <i data-lucide="trending-up" style={{ width: '14px', height: '14px', color: '#10b981' }}></i>
                Real-Time TCGPlayer Market Prices
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                <div style={{ background: '#070709', padding: '0.6rem 0.4rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', display: 'block' }}>Low</span>
                  <strong className="price-text" style={{ fontSize: '0.95rem', color: '#fff' }}>${lowPrice.toFixed(2)}</strong>
                </div>
                <div style={{ background: '#070709', padding: '0.6rem 0.4rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', display: 'block' }}>Mid</span>
                  <strong className="price-text" style={{ fontSize: '0.95rem', color: '#fff' }}>${midPrice.toFixed(2)}</strong>
                </div>
                <div style={{ background: '#070709', padding: '0.6rem 0.4rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', display: 'block' }}>High</span>
                  <strong className="price-text" style={{ fontSize: '0.95rem', color: '#fff' }}>${highPrice.toFixed(2)}</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.08)', padding: '0.6rem 0.4rem', borderRadius: '8px', border: '1px solid #fff', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: '#fff', fontWeight: '800', display: 'block' }}>Market</span>
                  <strong className="price-text" style={{ fontSize: '1rem', color: '#fff' }}>${marketPrice.toFixed(2)}</strong>
                </div>
              </div>
            </div>

            {/* Section 4: Modal Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginTop: '0.4rem' }}>
              <button
                className="btn-card-action"
                style={{ padding: '0.75rem', fontSize: '0.85rem', borderRadius: '8px' }}
                onClick={() => { onTrade(card); onClose(); }}
              >
                <i data-lucide="repeat" style={{ width: '16px', height: '16px' }}></i>
                Trade Card
              </button>

              <button
                className="btn-card-action btn-card-buy"
                style={{ padding: '0.75rem', fontSize: '0.85rem', borderRadius: '8px' }}
                onClick={() => { onBuy(card); onClose(); }}
              >
                <i data-lucide="shopping-cart" style={{ width: '16px', height: '16px' }}></i>
                Buy (${marketPrice.toFixed(2)})
              </button>
            </div>
          </div>
        </div>

        {/* Section 5: Amazon / Flipkart Style Recommendations Ribbon */}
        {recommendations.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border-color)', padding: '1.2rem', background: '#08080a' }}>
            <h4 style={{ fontSize: '0.8rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <i data-lucide="sparkles" style={{ width: '15px', height: '15px', color: 'var(--accent-yellow)' }}></i>
              Customers Also Liked
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.6rem' }}>
              {recommendations.map(rec => (
                <div
                  key={rec.id}
                  style={{
                    background: '#0d0d10',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    cursor: 'pointer'
                  }}
                  className="rec-card-item"
                  onClick={() => { onBuy(rec); }}
                >
                  <img
                    src={rec.images?.small}
                    alt={rec.name}
                    style={{ width: '100%', aspectRatio: '2.5/3.5', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.3rem' }}
                  />
                  <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {rec.name}
                  </div>
                  <div className="price-text" style={{ fontSize: '0.85rem', color: '#fff', marginTop: '0.2rem' }}>
                    ${rec.marketPrice.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';

export function CardItem({ card, onInspect, onBuy, onTrade }) {
  const price = card.marketPrice || 12.50;

  return (
    <div className="poke-card-container">
      <div className="poke-card-art-wrap" onClick={() => onInspect && onInspect(card)}>
        <span className="rarity-badge">{card.rarity || 'Rare'}</span>
        <img
          src={card.images?.small || card.images?.large}
          alt={card.name}
          className="poke-card-art"
          loading="lazy"
        />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h4 className="poke-card-name">{card.name}</h4>
          <div className="poke-card-set">{card.set?.name || 'Expansion'} • #{card.number || '1'}</div>
        </div>

        <div>
          <div className="poke-card-footer">
            <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>TCG Market</span>
            <span className="price-text">${price.toFixed(2)}</span>
          </div>

          <div className="card-actions-bar">
            <button className="btn-card-action" onClick={() => onTrade && onTrade(card)}>
              Trade
            </button>
            <button className="btn-card-action btn-card-buy" onClick={() => onBuy && onBuy(card)}>
              Buy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

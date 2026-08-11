import React, { useState } from 'react';

export function SellStudioModal({ isOpen, onClose, onListCard }) {
  if (!isOpen) return null;

  const [cardName, setCardName] = useState('');
  const [rarity, setRarity] = useState('Secret Rare');
  const [price, setPrice] = useState('125.00');
  const [condition, setCondition] = useState('PSA 10 Gem Mint');
  const [isForTrade, setIsForTrade] = useState(true);

  const handlePublish = (e) => {
    e.preventDefault();
    if (!cardName.trim()) return;

    const newCard = {
      id: 'custom-' + Date.now(),
      name: cardName,
      rarity: rarity,
      marketPrice: parseFloat(price) || 50.00,
      condition: condition,
      types: ['Fire'],
      set: { name: 'Seller Listing', series: 'Scarlet & Violet' },
      images: {
        small: 'https://images.pokemontcg.io/sv3pt5/183.png',
        large: 'https://images.pokemontcg.io/sv3pt5/183_hires.png'
      },
      isForTrade,
      isForSale: true,
      trend: '+0.0%',
      isTrendingUp: true
    };

    onListCard(newCard);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-glass-container" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ color: '#fff', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <i data-lucide="plus-circle" style={{ color: 'var(--accent-yellow)' }}></i>
            Sell & List Pokémon Card
          </h3>
          <button className="modal-close-btn" onClick={onClose}>
            <i data-lucide="x" style={{ width: '18px', height: '18px' }}></i>
          </button>
        </div>

        <form onSubmit={handlePublish} style={{ padding: '1.8rem' }}>
          <div className="form-group">
            <label className="form-label">Pokémon Card Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Charizard ex, Umbreon VMAX, Pikachu IR"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Rarity Tier</label>
              <select className="select-control" style={{ width: '100%', padding: '0.7rem' }} value={rarity} onChange={(e) => setRarity(e.target.value)}>
                <option value="Secret Rare">Secret Rare</option>
                <option value="Special Illustration Rare">Special Illustration Rare</option>
                <option value="Illustration Rare">Illustration Rare</option>
                <option value="Ultra Rare">Ultra Rare</option>
                <option value="Holo Rare">Holo Rare</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Listing Price ($)</label>
              <input
                type="number"
                step="0.01"
                className="form-input"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Card Condition</label>
            <div className="condition-picker">
              {['PSA 10 Gem Mint', 'PSA 9 Mint', 'Near Mint'].map(cond => (
                <div
                  key={cond}
                  className={`condition-chip ${condition === cond ? 'active' : ''}`}
                  onClick={() => setCondition(cond)}
                >
                  {cond}
                </div>
              ))}
            </div>
          </div>

          <div style={{ margin: '1.2rem 0', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <input
              type="checkbox"
              id="tradeToggle"
              checked={isForTrade}
              onChange={(e) => setIsForTrade(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-yellow)', cursor: 'pointer' }}
            />
            <label htmlFor="tradeToggle" style={{ color: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}>
              Open to Trade Proposals (Allow users to offer cards)
            </label>
          </div>

          <button
            type="submit"
            className="btn-submit-trade"
            style={{ marginTop: '1.5rem' }}
          >
            Publish Card Listing
          </button>
        </form>
      </div>
    </div>
  );
}

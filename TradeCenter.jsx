import React, { useState } from 'react';

export function TradeCenter({ binder, targetTradeCard, onClearTarget, onSubmitTrade, activeTrades, onCancelTrade }) {
  const [selectedBinderCardIds, setSelectedBinderCardIds] = useState([]);

  const toggleBinderCard = (cardId) => {
    if (selectedBinderCardIds.includes(cardId)) {
      setSelectedBinderCardIds(selectedBinderCardIds.filter(id => id !== cardId));
    } else {
      setSelectedBinderCardIds([...selectedBinderCardIds, cardId]);
    }
  };

  const offeredCards = binder.filter(c => selectedBinderCardIds.includes(c.id));
  const myOfferedValue = offeredCards.reduce((sum, c) => sum + (c.marketPrice || 0), 0);
  const targetValue = targetTradeCard ? (targetTradeCard.marketPrice || 0) : 0;

  const priceDiff = myOfferedValue - targetValue;
  const ratio = targetValue > 0 ? (myOfferedValue / targetValue) * 100 : 0;

  const getTradeFairness = () => {
    if (!targetTradeCard || offeredCards.length === 0) return { label: 'Awaiting Cards', class: 'fairness-even' };
    if (ratio >= 90 && ratio <= 110) return { label: '⚡ Fair Trade', class: 'fairness-even' };
    if (ratio > 110) return { label: '🔥 You Overpay (+$' + priceDiff.toFixed(2) + ')', class: 'fairness-overpay' };
    return { label: '⚠️ Underpay (-$' + Math.abs(priceDiff).toFixed(2) + ')', class: 'fairness-underpay' };
  };

  const fairness = getTradeFairness();

  const handlePropose = () => {
    if (offeredCards.length === 0 || !targetTradeCard) return;
    onSubmitTrade({
      id: 'trade-' + Date.now(),
      offeredCards,
      targetCard: targetTradeCard,
      offeredValue: myOfferedValue,
      targetValue,
      status: 'Pending',
      createdAt: new Date().toLocaleTimeString()
    });
    setSelectedBinderCardIds([]);
    onClearTarget();
  };

  return (
    <main className="container" style={{ paddingBottom: '4rem' }}>
      <div style={{ margin: '2rem 0 1rem 0' }}>
        <h2 style={{ fontSize: '2rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <i data-lucide="repeat" style={{ color: 'var(--accent-yellow)', width: '28px', height: '28px' }}></i>
          P2P Pokémon Card Trade Hub
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>Propose fair trades by offering cards from your binder against target market cards with real-time value balancing.</p>
      </div>

      <div className="trade-hub-layout">
        {/* Left Side: Offered Cards from Binder */}
        <div className="trade-panel">
          <div className="trade-panel-header">
            <span className="trade-panel-title">
              <i data-lucide="book-open" style={{ color: 'var(--accent-cyan)' }}></i>
              Your Binder Offer (${myOfferedValue.toFixed(2)})
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Select cards below</span>
          </div>

          <div style={{ flex: 1 }}>
            {binder.length === 0 ? (
              <div className="trade-slot-empty">
                <i data-lucide="inbox" style={{ width: '32px', height: '32px' }}></i>
                <p>Your binder is empty. Add cards to start trading!</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '0.8rem' }}>
                {binder.map(card => {
                  const isSelected = selectedBinderCardIds.includes(card.id);
                  return (
                    <div
                      key={card.id}
                      onClick={() => toggleBinderCard(card.id)}
                      style={{
                        background: isSelected ? 'rgba(255,203,5,0.15)' : 'rgba(255,255,255,0.03)',
                        border: isSelected ? '2px solid var(--accent-yellow)' : '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '10px',
                        padding: '0.5rem',
                        cursor: 'pointer',
                        textAlign: 'center',
                        position: 'relative'
                      }}
                    >
                      <img src={card.images?.large || card.images?.small} alt={card.name} style={{ width: '100%', borderRadius: '6px' }} />
                      <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#fff', marginTop: '0.3rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {card.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--accent-yellow)', fontWeight: '800' }}>
                        ${(card.marketPrice || 0).toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center: Live Trade Value Gauge */}
        <div className="trade-center-gauge">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>MARKET VALUE BALANCE</span>
            <h3 style={{ fontSize: '1.8rem', color: '#fff', margin: '0.3rem 0' }}>
              ${myOfferedValue.toFixed(2)} vs ${targetValue.toFixed(2)}
            </h3>
            <span className={`trade-fairness-badge ${fairness.class}`}>{fairness.label}</span>
          </div>

          <div className="trade-value-balance">
            <div className="trade-balance-bar" style={{ width: `${Math.min(100, ratio / 2)}%` }}></div>
          </div>

          <button
            className="btn-submit-trade"
            disabled={offeredCards.length === 0 || !targetTradeCard}
            onClick={handlePropose}
          >
            <i data-lucide="send" style={{ width: '18px', height: '18px' }}></i>
            Submit Trade Proposal
          </button>
        </div>

        {/* Right Side: Target Market Card */}
        <div className="trade-panel">
          <div className="trade-panel-header">
            <span className="trade-panel-title">
              <i data-lucide="target" style={{ color: 'var(--accent-rose)' }}></i>
              Target Requested Card
            </span>
            {targetTradeCard && (
              <button onClick={onClearTarget} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: '0.8rem' }}>
                Change
              </button>
            )}
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {!targetTradeCard ? (
              <div className="trade-slot-empty">
                <i data-lucide="plus-circle" style={{ width: '36px', height: '36px' }}></i>
                <p>Click "Trade" on any card in the Marketplace to load target item!</p>
              </div>
            ) : (
              <div style={{ width: '180px', textAlign: 'center' }}>
                <img src={targetTradeCard.images?.large || targetTradeCard.images?.small} alt={targetTradeCard.name} style={{ width: '100%', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.6)' }} />
                <h4 style={{ color: '#fff', marginTop: '0.5rem' }}>{targetTradeCard.name}</h4>
                <span style={{ color: 'var(--accent-yellow)', fontWeight: '800', fontSize: '1.1rem' }}>
                  ${targetValue.toFixed(2)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active Trade Offers */}
      {activeTrades.length > 0 && (
        <div style={{ marginTop: '3rem', background: 'rgba(16,20,30,0.8)', border: '1px solid var(--bg-glass-border)', borderRadius: '16px', padding: '1.5rem' }}>
          <h3 style={{ color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <i data-lucide="clock" style={{ color: 'var(--accent-yellow)' }}></i>
            Active Submitted Trade Proposals ({activeTrades.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {activeTrades.map(trade => (
              <div key={trade.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <span style={{ color: '#fff', fontWeight: '700' }}>Offering {trade.offeredCards.length} cards (${trade.offeredValue.toFixed(2)})</span>
                  <span style={{ color: 'var(--text-dim)', margin: '0 0.5rem' }}>➔</span>
                  <span style={{ color: 'var(--accent-yellow)', fontWeight: '700' }}>{trade.targetCard.name} (${trade.targetValue.toFixed(2)})</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.2rem' }}>Submitted at {trade.createdAt}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <span style={{ background: 'rgba(5,255,161,0.15)', color: 'var(--accent-green)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700' }}>
                    {trade.status}
                  </span>
                  <button onClick={() => onCancelTrade(trade.id)} style={{ background: 'rgba(255,42,109,0.15)', border: 'none', color: 'var(--accent-rose)', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '700' }}>
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

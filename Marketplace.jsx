import React, { useState, useEffect } from 'react';
import { CardItem } from './CardItem.jsx';
import { fetchPokemonSets } from '../services/pokemonApi.js';

export function Marketplace({ cards, totalCount, page, setPage, isLoading, onInspect, onBuy, onTrade, selectedCategory, setSelectedCategory, selectedType, setSelectedType, selectedSet, setSelectedSet, sortBy, setSortBy }) {
  const [setsList, setSetsList] = useState([]);

  const rarities = ['All', 'Rare Holo', 'Ultra Rare', 'Secret Rare', 'Special Illustration Rare', 'Illustration Rare', 'Common', 'Uncommon'];
  const types = ['All', 'Fire', 'Water', 'Lightning', 'Grass', 'Psychic', 'Dragon', 'Darkness', 'Colorless'];

  useEffect(() => {
    fetchPokemonSets().then(sets => {
      setSetsList(sets);
    });
  }, []);

  // Group sets by Series / Era Collections
  const groupedSets = setsList.reduce((acc, s) => {
    const series = s.series || 'Other Expansion Collections';
    if (!acc[series]) acc[series] = [];
    acc[series].push(s);
    return acc;
  }, {});

  const totalPages = Math.ceil(totalCount / 60);

  return (
    <main className="container">
      {/* Organized Filter Panel */}
      <section className="filter-toolbar">
        {/* Top Control Bar: Collection Era, Rarity & Sort */}
        <div className="filter-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.2rem', alignItems: 'end' }}>
          {/* Collection Era Filter (Number of cards option removed) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Collection Era
            </label>
            <select
              className="select-control"
              style={{ width: '100%' }}
              value={selectedSet}
              onChange={(e) => { setSelectedSet(e.target.value); setPage(1); }}
            >
              <option value="All">All Expansion Sets</option>
              {Object.keys(groupedSets).map(seriesName => (
                <optgroup key={seriesName} label={`--- ${seriesName} ---`}>
                  {groupedSets[seriesName].map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Rarity Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Card Rarity
            </label>
            <select
              className="select-control"
              style={{ width: '100%' }}
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }}
            >
              {rarities.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Sort Order */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Sort Market Order
            </label>
            <select
              className="select-control"
              style={{ width: '100%' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="price-desc">Market Price: High to Low</option>
              <option value="price-asc">Market Price: Low to High</option>
              <option value="name">Card Name (A - Z)</option>
            </select>
          </div>
        </div>

        {/* Decorative Divider */}
        <div style={{ height: '1px', background: '#1a1a1a', margin: '0.4rem 0' }}></div>

        {/* Bottom Bar: Type Filter Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Elemental Type:
          </span>
          <div className="type-filter-pills" style={{ flex: 1 }}>
            {types.map(t => (
              <button
                key={t}
                className={`type-pill ${selectedType === t ? 'active' : ''}`}
                onClick={() => { setSelectedType(t); setPage(1); }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Card Grid View */}
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: '#fff' }}>
          <p style={{ color: 'var(--text-muted)' }}>Loading cards from collection database...</p>
        </div>
      ) : cards.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ color: '#fff' }}>No cards found for this selection</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Try clearing your search query, expansion set, or rarity filter.</p>
        </div>
      ) : (
        <>
          <section className="cards-grid">
            {cards.map(card => (
              <CardItem
                key={card.id}
                card={card}
                onInspect={onInspect}
                onBuy={onBuy}
                onTrade={onTrade}
              />
            ))}
          </section>

          {/* Pagination Navigation Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', margin: '2rem 0 4rem 0' }}>
            <button
              disabled={page <= 1}
              onClick={() => { setPage(page - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{
                background: page <= 1 ? 'rgba(255,255,255,0.03)' : '#ffffff',
                color: page <= 1 ? 'var(--text-dim)' : '#000000',
                border: 'none',
                padding: '0.6rem 1.2rem',
                borderRadius: '8px',
                fontWeight: '800',
                cursor: page <= 1 ? 'not-allowed' : 'pointer'
              }}
            >
              ← Previous Page
            </button>

            <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '700' }} className="price-text">
              Page <strong style={{ color: '#ffffff' }}>{page}</strong> of {totalPages > 0 ? totalPages : 250}
            </span>

            <button
              disabled={page >= totalPages && totalPages > 0}
              onClick={() => { setPage(page + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{
                background: '#ffffff',
                color: '#000000',
                border: 'none',
                padding: '0.6rem 1.2rem',
                borderRadius: '8px',
                fontWeight: '800',
                cursor: 'pointer'
              }}
            >
              Next Page →
            </button>
          </div>
        </>
      )}
    </main>
  );
}

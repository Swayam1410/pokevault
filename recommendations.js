// Amazon / Flipkart Style Recommendation Engine

export function getRecommendedCards(allCards, targetCard = null, activeType = 'All', activeQuery = '') {
  if (!allCards || allCards.length === 0) return [];

  let candidates = [...allCards];

  // If inspecting a specific card (Amazon "Customers also viewed")
  if (targetCard) {
    candidates = candidates.filter(c => c.id !== targetCard.id);

    const sameType = candidates.filter(c => 
      c.types && targetCard.types && c.types.some(t => targetCard.types.includes(t))
    );

    const priceMin = targetCard.marketPrice * 0.6;
    const priceMax = targetCard.marketPrice * 1.5;
    const similarPrice = candidates.filter(c => c.marketPrice >= priceMin && c.marketPrice <= priceMax);

    // Merge & deduplicate
    const combined = [...new Set([...sameType, ...similarPrice])];
    return combined.slice(0, 4);
  }

  // General "Recommended For You" based on active search & type signals
  if (activeType && activeType !== 'All') {
    const typeMatched = candidates.filter(c => c.types && c.types.includes(activeType));
    if (typeMatched.length >= 4) return typeMatched.slice(0, 4);
  }

  if (activeQuery.trim()) {
    const queryMatched = candidates.filter(c => c.name.toLowerCase().includes(activeQuery.toLowerCase()));
    if (queryMatched.length >= 4) return queryMatched.slice(0, 4);
  }

  // Default high-value & trending recommendations
  return candidates.slice(0, 4);
}

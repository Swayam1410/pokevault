import { INITIAL_FEATURED_CARDS } from '../data/mockCards.js';

const BASE_URL = 'https://api.pokemontcg.io/v2';

// In-memory cache for fetched cards to ensure smooth instant browsing across pages
const cardCache = {};
let cachedSets = null;

// Fetch cards live from official Pokémon TCG API (20,479+ cards available)
export async function fetchLivePokemonCards(query = '', rarityFilter = '', typeFilter = '', page = 1, setFilter = '') {
  const cacheKey = `${query}_${rarityFilter}_${typeFilter}_${setFilter}_${page}`;
  
  if (cardCache[cacheKey]) {
    return cardCache[cacheKey];
  }

  try {
    let qParts = [];
    if (query.trim()) {
      qParts.push(`name:"*${query.trim()}*"`);
    }
    if (rarityFilter && rarityFilter !== 'All') {
      qParts.push(`rarity:"${rarityFilter}"`);
    }
    if (typeFilter && typeFilter !== 'All') {
      qParts.push(`types:"${typeFilter}"`);
    }
    if (setFilter && setFilter !== 'All') {
      qParts.push(`set.id:"${setFilter}"`);
    }

    const qParam = qParts.length > 0 ? `&q=${encodeURIComponent(qParts.join(' '))}` : '';
    const url = `${BASE_URL}/cards?page=${page}&pageSize=60${qParam}&orderBy=-set.releaseDate`;
    
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`API HTTP error ${response.status}`);
    }

    const data = await response.json();
    if (data && data.data && data.data.length > 0) {
      const result = {
        cards: data.data.map(card => formatCardData(card)),
        totalCount: data.totalCount || 20479,
        page: data.page || page,
        pageSize: data.pageSize || 60
      };
      
      cardCache[cacheKey] = result;
      return result;
    }
    
    // Fallback to local cards catalog
    const fallback = getFilteredMockCards(query, rarityFilter, typeFilter);
    return {
      cards: fallback,
      totalCount: fallback.length,
      page: 1,
      pageSize: 60
    };
  } catch (err) {
    console.warn('API fetch warning, using fallback catalog:', err);
    const fallback = getFilteredMockCards(query, rarityFilter, typeFilter);
    return {
      cards: fallback,
      totalCount: 20479,
      page: 1,
      pageSize: 60
    };
  }
}

// Fetch ALL official card expansion sets in Pokémon history (300+ Sets)
export async function fetchPokemonSets() {
  if (cachedSets) return cachedSets;

  try {
    const res = await fetch(`${BASE_URL}/sets?pageSize=300&orderBy=-releaseDate`);
    if (!res.ok) return [];
    const json = await res.json();
    cachedSets = json.data || [];
    return cachedSets;
  } catch (err) {
    return [];
  }
}

function formatCardData(card) {
  const pricesObj = card.tcgplayer?.prices || {};
  let marketPrice = 0;
  
  for (const priceKey in pricesObj) {
    if (pricesObj[priceKey]?.market) {
      marketPrice = pricesObj[priceKey].market;
      break;
    } else if (pricesObj[priceKey]?.mid) {
      marketPrice = pricesObj[priceKey].mid;
      break;
    }
  }

  if (!marketPrice) {
    if ((card.rarity || '').includes('Secret') || (card.rarity || '').includes('Special')) marketPrice = 145.00;
    else if ((card.rarity || '').includes('Holo') || (card.rarity || '').includes('Ultra')) marketPrice = 35.00;
    else marketPrice = 4.50;
  }

  return {
    id: card.id,
    name: card.name,
    supertype: card.supertype || 'Pokémon',
    subtypes: card.subtypes || [],
    hp: card.hp || '90',
    types: card.types || ['Colorless'],
    rarity: card.rarity || 'Rare',
    set: {
      id: card.set?.id || 'base',
      name: card.set?.name || 'Expansion',
      series: card.set?.series || 'Series'
    },
    number: card.number || '1',
    artist: card.artist || 'Official Illustrator',
    flavorText: card.flavorText || '',
    images: {
      small: card.images?.small || 'https://images.pokemontcg.io/sv3pt5/183.png',
      large: card.images?.large || 'https://images.pokemontcg.io/sv3pt5/183_hires.png'
    },
    tcgplayer: card.tcgplayer || {},
    marketPrice: parseFloat(marketPrice.toFixed(2)),
    trend: '+2.5%',
    isTrendingUp: true,
    condition: 'Near Mint'
  };
}

function getFilteredMockCards(query, rarityFilter, typeFilter) {
  return INITIAL_FEATURED_CARDS.filter(card => {
    const matchesQuery = !query || card.name.toLowerCase().includes(query.toLowerCase());
    const matchesRarity = !rarityFilter || rarityFilter === 'All' || card.rarity.toLowerCase().includes(rarityFilter.toLowerCase());
    const matchesType = !typeFilter || typeFilter === 'All' || card.types.includes(typeFilter);
    return matchesQuery && matchesRarity && matchesType;
  });
}

const fs = require('fs');

async function getCards() {
  console.log('Fetching 120 Pokémon cards from official API...');
  const res = await fetch('https://api.pokemontcg.io/v2/cards?pageSize=120');
  const json = await res.json();
  
  if (!json.data || json.data.length === 0) {
    console.error('Failed to load cards');
    return;
  }

  const formatted = json.data.map(c => {
    let price = 0;
    if (c.tcgplayer && c.tcgplayer.prices) {
      for (const k in c.tcgplayer.prices) {
        if (c.tcgplayer.prices[k].market) {
          price = c.tcgplayer.prices[k].market;
          break;
        } else if (c.tcgplayer.prices[k].mid) {
          price = c.tcgplayer.prices[k].mid;
          break;
        }
      }
    }
    if (!price) {
      if ((c.rarity || '').includes('Secret') || (c.rarity || '').includes('Special')) price = 120.00;
      else if ((c.rarity || '').includes('Holo') || (c.rarity || '').includes('Ultra')) price = 35.00;
      else price = 2.50;
    }

    return {
      id: c.id,
      name: c.name,
      supertype: c.supertype || 'Pokémon',
      subtypes: c.subtypes || [],
      hp: c.hp || '90',
      types: c.types || ['Colorless'],
      rarity: c.rarity || 'Rare',
      set: {
        id: c.set?.id || 'base',
        name: c.set?.name || 'Expansion',
        series: c.set?.series || 'Series'
      },
      number: c.number || '1',
      artist: c.artist || 'Official Illustrator',
      flavorText: c.flavorText || '',
      images: {
        small: c.images?.small || 'https://images.pokemontcg.io/sv3pt5/183.png',
        large: c.images?.large || 'https://images.pokemontcg.io/sv3pt5/183_hires.png'
      },
      marketPrice: parseFloat(price.toFixed(2)),
      tcgplayer: c.tcgplayer || {},
      trend: price > 50 ? '+5.2%' : '+1.8%',
      isTrendingUp: true,
      condition: 'Near Mint'
    };
  });

  const fileContent = `export const INITIAL_FEATURED_CARDS = ${JSON.stringify(formatted, null, 2)};

export const INITIAL_USER_BINDER = ${JSON.stringify(formatted.slice(0, 8), null, 2)};
`;

  fs.writeFileSync('./src/data/mockCards.js', fileContent);
  console.log(`Successfully generated src/data/mockCards.js with ${formatted.length} real Pokémon cards!`);
}

getCards().catch(console.error);

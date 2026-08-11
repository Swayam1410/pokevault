(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/main.jsx
  var import_react10 = __toESM(__require("react"));
  var import_client = __toESM(__require("react-dom/client"));

  // src/App.jsx
  var import_react9 = __toESM(__require("react"));

  // src/data/mockCards.js
  var INITIAL_FEATURED_CARDS = [
    {
      "id": "hgss4-1",
      "name": "Aggron",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "140",
      "types": [
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss4",
        "name": "HS\u2014Triumphant",
        "series": "HeartGold & SoulSilver"
      },
      "number": "1",
      "artist": "Kagemaru Himeno",
      "flavorText": "You can tell its age by the length of its iron horns. It claims an entire mountain as its territory.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss4/1.png",
        "large": "https://images.pokemontcg.io/hgss4/1_hires.png"
      },
      "marketPrice": 9.71,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 6.19,
            "mid": 10,
            "high": 109.71,
            "market": 9.71,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 6.61,
            "mid": 24.99,
            "high": 250,
            "market": 17.84,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy5-1",
      "name": "Weedle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "xy5",
        "name": "Primal Clash",
        "series": "XY"
      },
      "number": "1",
      "artist": "Midori Harada",
      "flavorText": "Its poison stinger is very powerful. Its bright-colored body is intended to warn off its enemies.",
      "images": {
        "small": "https://images.pokemontcg.io/xy5/1.png",
        "large": "https://images.pokemontcg.io/xy5/1_hires.png"
      },
      "marketPrice": 0.21,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy5-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.02,
            "mid": 0.21,
            "high": 1e3,
            "market": 0.21,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.25,
            "mid": 0.59,
            "high": 19.98,
            "market": 0.59,
            "directLow": 0.37
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl1-1",
      "name": "Ampharos",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Lightning"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl1",
        "name": "Platinum",
        "series": "Platinum"
      },
      "number": "1",
      "artist": "Atsuko Nishida",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl1/1.png",
        "large": "https://images.pokemontcg.io/pl1/1_hires.png"
      },
      "marketPrice": 29.98,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 23.99,
            "mid": 32,
            "high": 389.5,
            "market": 29.98,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 23.2,
            "mid": 38.86,
            "high": 249,
            "market": 23.75,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dp3-1",
      "name": "Ampharos",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Lightning"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dp3",
        "name": "Secret Wonders",
        "series": "Diamond & Pearl"
      },
      "number": "1",
      "artist": "Kouki Saitou",
      "flavorText": "The tip of its tail shines brightly. In the olden days, people sent signals using the tail's light.",
      "images": {
        "small": "https://images.pokemontcg.io/dp3/1.png",
        "large": "https://images.pokemontcg.io/dp3/1_hires.png"
      },
      "marketPrice": 42.56,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dp3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 37,
            "mid": 41.92,
            "high": 237.04,
            "market": 42.56,
            "directLow": 39.99
          },
          "reverseHolofoil": {
            "low": 25,
            "mid": 99.99,
            "high": 241.36,
            "market": 27.06,
            "directLow": 25
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "det1-1",
      "name": "Bulbasaur",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "det1",
        "name": "Detective Pikachu",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "MPC Film",
      "flavorText": "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pok\xE9mon.",
      "images": {
        "small": "https://images.pokemontcg.io/det1/1.png",
        "large": "https://images.pokemontcg.io/det1/1_hires.png"
      },
      "marketPrice": 0.93,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/det1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 0.2,
            "mid": 0.99,
            "high": 37.47,
            "market": 0.93,
            "directLow": 1.45
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dv1-1",
      "name": "Dratini",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "40",
      "types": [
        "Dragon"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dv1",
        "name": "Dragon Vault",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Masakazu Fukuda",
      "flavorText": 'It is called the "Mirage Pok\xE9mon" because so few have seen it. Its shed skin has been found.',
      "images": {
        "small": "https://images.pokemontcg.io/dv1/1.png",
        "large": "https://images.pokemontcg.io/dv1/1_hires.png"
      },
      "marketPrice": 4.23,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dv1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 2.72,
            "mid": 3.8,
            "high": 94.92,
            "market": 4.23,
            "directLow": 3.55
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "mcd19-1",
      "name": "Caterpie",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "mcd19",
        "name": "McDonald's Collection 2019",
        "series": "Other"
      },
      "number": "1",
      "artist": "Sekio",
      "flavorText": "When attacked by bird Pok\xE9mon, it resists by releasing a terrifically strong odor from its antennae, but it often becomes their prey.",
      "images": {
        "small": "https://images.pokemontcg.io/mcd19/1.png",
        "large": "https://images.pokemontcg.io/mcd19/1_hires.png"
      },
      "marketPrice": 14.22,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/mcd19-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 6.19,
            "mid": 10.5,
            "high": 581.88,
            "market": 14.22,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl3-1",
      "name": "Absol G",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "SP"
      ],
      "hp": "70",
      "types": [
        "Darkness"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl3",
        "name": "Supreme Victors",
        "series": "Platinum"
      },
      "number": "1",
      "artist": "Yusuke Ishikawa",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl3/1.png",
        "large": "https://images.pokemontcg.io/pl3/1_hires.png"
      },
      "marketPrice": 32.08,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 27.83,
            "mid": 28,
            "high": 164.9,
            "market": 32.08,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 24.99,
            "mid": 98.05,
            "high": 403.66,
            "market": 42.5,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex12-1",
      "name": "Aerodactyl",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "70",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex12",
        "name": "Legend Maker",
        "series": "EX"
      },
      "number": "1",
      "artist": "Hajime Kusajima",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex12/1.png",
        "large": "https://images.pokemontcg.io/ex12/1_hires.png"
      },
      "marketPrice": 79.57,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex12-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 49.99,
            "mid": 120,
            "high": 311.2,
            "market": 79.57,
            "directLow": 199.98
          },
          "reverseHolofoil": {
            "low": 93,
            "mid": 97.72,
            "high": 1251.88,
            "market": 125,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex3-1",
      "name": "Absol",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "70",
      "types": [
        "Darkness"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex3",
        "name": "Dragon",
        "series": "EX"
      },
      "number": "1",
      "artist": "Naoyo Kimura",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex3/1.png",
        "large": "https://images.pokemontcg.io/ex3/1_hires.png"
      },
      "marketPrice": 164.66,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 139.99,
            "mid": 290,
            "high": 2349.9,
            "market": 164.66,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 77.64,
            "mid": 372.32,
            "high": 840,
            "market": 101.41,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ru1-1",
      "name": "Venusaur",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "140",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "ru1",
        "name": "Pok\xE9mon Rumble",
        "series": "Other"
      },
      "number": "1",
      "artist": "Pokemon Rumble",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ru1/1.png",
        "large": "https://images.pokemontcg.io/ru1/1_hires.png"
      },
      "marketPrice": 279.93,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ru1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 129.99,
            "mid": 279.89,
            "high": 279.96,
            "market": 279.93,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ecard2-H1",
      "name": "Ampharos",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "100",
      "types": [
        "Lightning"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ecard2",
        "name": "Aquapolis",
        "series": "E-Card"
      },
      "number": "H1",
      "artist": "Shin-ichi Yoshida",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ecard2/H1.png",
        "large": "https://images.pokemontcg.io/ecard2/H1_hires.png"
      },
      "marketPrice": 35,
      "tcgplayer": {},
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base4-1",
      "name": "Alakazam",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "80",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base4",
        "name": "Base Set 2",
        "series": "Base"
      },
      "number": "1",
      "artist": "Ken Sugimori",
      "flavorText": "Its brain can outperform a supercomputer. Its intelligence quotient is said to be 5000.",
      "images": {
        "small": "https://images.pokemontcg.io/base4/1.png",
        "large": "https://images.pokemontcg.io/base4/1_hires.png"
      },
      "marketPrice": 54.7,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 31.76,
            "mid": 40,
            "high": 199.98,
            "market": 54.7,
            "directLow": 33.18
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "hgss1-1",
      "name": "Arcanine",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "110",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss1",
        "name": "HeartGold & SoulSilver",
        "series": "HeartGold & SoulSilver"
      },
      "number": "1",
      "artist": "Naoki Saito",
      "flavorText": "This legendary Chinese Pok\xE9mon is considered magnificent. Many people are enchanted by its grand mane.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss1/1.png",
        "large": "https://images.pokemontcg.io/hgss1/1_hires.png"
      },
      "marketPrice": 75.84,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 32.97,
            "mid": 77.09,
            "high": 552,
            "market": 75.84,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 24.19,
            "mid": 38.34,
            "high": 335.9,
            "market": 34.56,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex11-1",
      "name": "Beedrill \u03B4",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "90",
      "types": [
        "Grass",
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex11",
        "name": "Delta Species",
        "series": "EX"
      },
      "number": "1",
      "artist": "Masakazu Fukuda",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex11/1.png",
        "large": "https://images.pokemontcg.io/ex11/1_hires.png"
      },
      "marketPrice": 45.58,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex11-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 49.99,
            "mid": 67.88,
            "high": 96.75,
            "market": 45.58,
            "directLow": 65.77
          },
          "reverseHolofoil": {
            "low": 44.49,
            "mid": 66.48,
            "high": 82.95,
            "market": 80.49,
            "directLow": 51
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex7-1",
      "name": "Azumarill",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Water"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex7",
        "name": "Team Rocket Returns",
        "series": "EX"
      },
      "number": "1",
      "artist": "Sumiyoshi Kizuki",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex7/1.png",
        "large": "https://images.pokemontcg.io/ex7/1_hires.png"
      },
      "marketPrice": 6.8,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex7-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 50,
            "mid": 75,
            "high": 115,
            "market": 6.8,
            "directLow": null
          },
          "holofoil": {
            "low": 47.68,
            "mid": 65,
            "high": 89.99,
            "market": 46.11,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 399.95,
            "mid": 499.99,
            "high": 799.5,
            "market": 85.65,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "gym1-1",
      "name": "Blaine's Moltres",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "90",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "gym1",
        "name": "Gym Heroes",
        "series": "Gym"
      },
      "number": "1",
      "artist": "Ken Sugimori",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/gym1/1.png",
        "large": "https://images.pokemontcg.io/gym1/1_hires.png"
      },
      "marketPrice": 185.58,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/gym1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 190,
            "mid": 737.5,
            "high": 1500,
            "market": 185.58,
            "directLow": null
          },
          "unlimitedHolofoil": {
            "low": 92.69,
            "mid": 148.75,
            "high": 879.52,
            "market": 133.05,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base3-1",
      "name": "Aerodactyl",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "60",
      "types": [
        "Fighting"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base3",
        "name": "Fossil",
        "series": "Base"
      },
      "number": "1",
      "artist": "Kagemaru Himeno",
      "flavorText": "A ferocious prehistoric Pok\xE9mon that goes for the enemy's throat with its serrated saw-like fangs.",
      "images": {
        "small": "https://images.pokemontcg.io/base3/1.png",
        "large": "https://images.pokemontcg.io/base3/1_hires.png"
      },
      "marketPrice": 84.42,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 71.24,
            "mid": 104,
            "high": 1248.9,
            "market": 84.42,
            "directLow": null
          },
          "unlimitedHolofoil": {
            "low": 22.93,
            "mid": 30.27,
            "high": 4320.99,
            "market": 40.7,
            "directLow": 31.97
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm9-1",
      "name": "Celebi & Venusaur-GX",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "hp": "270",
      "types": [
        "Grass"
      ],
      "rarity": "Rare Holo GX",
      "set": {
        "id": "sm9",
        "name": "Team Up",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "Mitsuhiro Arita",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/sm9/1.png",
        "large": "https://images.pokemontcg.io/sm9/1_hires.png"
      },
      "marketPrice": 53.66,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm9-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 44.5,
            "mid": 57.13,
            "high": 482.94,
            "market": 53.66,
            "directLow": 57.13
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy2-1",
      "name": "Caterpie",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "40",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "xy2",
        "name": "Flashfire",
        "series": "XY"
      },
      "number": "1",
      "artist": "Sumiyoshi Kizuki",
      "flavorText": "For protection, it releases a horrible stench from the antennae on its head to drive away enemies.",
      "images": {
        "small": "https://images.pokemontcg.io/xy2/1.png",
        "large": "https://images.pokemontcg.io/xy2/1_hires.png"
      },
      "marketPrice": 0.23,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy2-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.05,
            "mid": 0.24,
            "high": 19.99,
            "market": 0.23,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.25,
            "mid": 0.74,
            "high": 23.49,
            "market": 0.81,
            "directLow": 0.73
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop6-1",
      "name": "Bastiodon",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Metal"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop6",
        "name": "POP Series 6",
        "series": "POP"
      },
      "number": "1",
      "artist": "Kazuyuki Kano",
      "flavorText": "Any frontal attack is repulsed. It is a docile Pok\xE9mon that feeds on grass and berries.",
      "images": {
        "small": "https://images.pokemontcg.io/pop6/1.png",
        "large": "https://images.pokemontcg.io/pop6/1_hires.png"
      },
      "marketPrice": 6.34,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop6-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 2.48,
            "mid": 7.6,
            "high": 58.37,
            "market": 6.34,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ecard2-H2",
      "name": "Arcanine",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "90",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ecard2",
        "name": "Aquapolis",
        "series": "E-Card"
      },
      "number": "H2",
      "artist": "Kyoko Umemoto",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ecard2/H2.png",
        "large": "https://images.pokemontcg.io/ecard2/H2_hires.png"
      },
      "marketPrice": 35,
      "tcgplayer": {},
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "hgss4-2",
      "name": "Altaria",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "90",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss4",
        "name": "HS\u2014Triumphant",
        "series": "HeartGold & SoulSilver"
      },
      "number": "2",
      "artist": "Ryo Ueda",
      "flavorText": "It flies gracefully through the sky. Its melodic humming makes you feel like you're in a dream.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss4/2.png",
        "large": "https://images.pokemontcg.io/hgss4/2_hires.png"
      },
      "marketPrice": 10.91,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss4-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 10.91,
            "mid": 20.76,
            "high": 137.3,
            "market": 10.91,
            "directLow": 12.69
          },
          "reverseHolofoil": {
            "low": 11,
            "mid": 26.76,
            "high": 149.5,
            "market": 11.27,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl1-2",
      "name": "Blastoise",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Water"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl1",
        "name": "Platinum",
        "series": "Platinum"
      },
      "number": "2",
      "artist": "Kagemaru Himeno",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl1/2.png",
        "large": "https://images.pokemontcg.io/pl1/2_hires.png"
      },
      "marketPrice": 51.05,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 36,
            "mid": 117.5,
            "high": 550,
            "market": 51.05,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 25.99,
            "mid": 126.6,
            "high": 631.18,
            "market": 35,
            "directLow": 631.18
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex3-2",
      "name": "Altaria",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex3",
        "name": "Dragon",
        "series": "EX"
      },
      "number": "2",
      "artist": "Atsuko Nishida",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex3/2.png",
        "large": "https://images.pokemontcg.io/ex3/2_hires.png"
      },
      "marketPrice": 61.05,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex3-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 49.99,
            "mid": 99.99,
            "high": 584,
            "market": 61.05,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 11.44,
            "mid": 27.53,
            "high": 349.9,
            "market": 25.75,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dp3-2",
      "name": "Blastoise",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "120",
      "types": [
        "Water"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dp3",
        "name": "Secret Wonders",
        "series": "Diamond & Pearl"
      },
      "number": "2",
      "artist": "Daisuke Ito",
      "flavorText": "The jets of water it spouts from the rocket cannons on its shell can punch through thick steel.",
      "images": {
        "small": "https://images.pokemontcg.io/dp3/2.png",
        "large": "https://images.pokemontcg.io/dp3/2_hires.png"
      },
      "marketPrice": 95.08,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dp3-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 60.7,
            "mid": 101.01,
            "high": 789.78,
            "market": 95.08,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 44.72,
            "mid": 418,
            "high": 4249.48,
            "market": 98.32,
            "directLow": 418
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base3-2",
      "name": "Articuno",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "70",
      "types": [
        "Water"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base3",
        "name": "Fossil",
        "series": "Base"
      },
      "number": "2",
      "artist": "Mitsuhiro Arita",
      "flavorText": "A legendary bird Pok\xE9mon that is said to appear to doomed people who are lost in icy mountains.",
      "images": {
        "small": "https://images.pokemontcg.io/base3/2.png",
        "large": "https://images.pokemontcg.io/base3/2_hires.png"
      },
      "marketPrice": 202.49,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base3-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 156.2,
            "mid": 212.5,
            "high": 1949.9,
            "market": 202.49,
            "directLow": null
          },
          "unlimitedHolofoil": {
            "low": 35.43,
            "mid": 48.29,
            "high": 307.71,
            "market": 75.05,
            "directLow": 107.98
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl3-2",
      "name": "Blaziken FB",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "SP"
      ],
      "hp": "80",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl3",
        "name": "Supreme Victors",
        "series": "Platinum"
      },
      "number": "2",
      "artist": "Motofumi Fujiwara",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl3/2.png",
        "large": "https://images.pokemontcg.io/pl3/2_hires.png"
      },
      "marketPrice": 37.76,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl3-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 34.99,
            "mid": 44.22,
            "high": 299.84,
            "market": 37.76,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 18.78,
            "mid": 36.59,
            "high": 420,
            "market": 36,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex11-2",
      "name": "Crobat \u03B4",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "90",
      "types": [
        "Grass",
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex11",
        "name": "Delta Species",
        "series": "EX"
      },
      "number": "2",
      "artist": "Ryo Ueda",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex11/2.png",
        "large": "https://images.pokemontcg.io/ex11/2_hires.png"
      },
      "marketPrice": 25.85,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex11-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 22.99,
            "mid": 32.88,
            "high": 299.99,
            "market": 25.85,
            "directLow": 32.88
          },
          "reverseHolofoil": {
            "low": 80,
            "mid": 82.5,
            "high": 129.99,
            "market": 76.62,
            "directLow": 97.69
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop6-2",
      "name": "Lucario",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "90",
      "types": [
        "Fighting"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop6",
        "name": "POP Series 6",
        "series": "POP"
      },
      "number": "2",
      "artist": "Kouki Saitou",
      "flavorText": "It has the ability to sense the auras of all things. It understands human speech.",
      "images": {
        "small": "https://images.pokemontcg.io/pop6/2.png",
        "large": "https://images.pokemontcg.io/pop6/2_hires.png"
      },
      "marketPrice": 32.4,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop6-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 23,
            "mid": 36.49,
            "high": 444.8,
            "market": 32.4,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy2-2",
      "name": "Metapod",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "70",
      "types": [
        "Grass"
      ],
      "rarity": "Uncommon",
      "set": {
        "id": "xy2",
        "name": "Flashfire",
        "series": "XY"
      },
      "number": "2",
      "artist": "kawayoo",
      "flavorText": "A steel-hard shell protects its tender body. It quietly endures hardships while awaiting evolution.",
      "images": {
        "small": "https://images.pokemontcg.io/xy2/2.png",
        "large": "https://images.pokemontcg.io/xy2/2_hires.png"
      },
      "marketPrice": 0.29,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy2-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.05,
            "mid": 0.29,
            "high": 19.98,
            "market": 0.29,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.39,
            "mid": 0.89,
            "high": 23.49,
            "market": 1.38,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base4-2",
      "name": "Blastoise",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "100",
      "types": [
        "Water"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base4",
        "name": "Base Set 2",
        "series": "Base"
      },
      "number": "2",
      "artist": "Ken Sugimori",
      "flavorText": "A brutal Pok\xE9mon with pressurized water jets on its shell. They are used for high-speed tackles.",
      "images": {
        "small": "https://images.pokemontcg.io/base4/2.png",
        "large": "https://images.pokemontcg.io/base4/2_hires.png"
      },
      "marketPrice": 150.8,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base4-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 96,
            "mid": 115,
            "high": 1279.78,
            "market": 150.8,
            "directLow": 110.57
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "gym1-2",
      "name": "Brock's Rhydon",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Fighting"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "gym1",
        "name": "Gym Heroes",
        "series": "Gym"
      },
      "number": "2",
      "artist": "Ken Sugimori",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/gym1/2.png",
        "large": "https://images.pokemontcg.io/gym1/2_hires.png"
      },
      "marketPrice": 122.57,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/gym1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 92.42,
            "mid": 150,
            "high": 1264,
            "market": 122.57,
            "directLow": 92.42
          },
          "unlimitedHolofoil": {
            "low": 19,
            "mid": 39.99,
            "high": 800,
            "market": 38.69,
            "directLow": 79.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "hgss1-2",
      "name": "Azumarill",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "90",
      "types": [
        "Water"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss1",
        "name": "HeartGold & SoulSilver",
        "series": "HeartGold & SoulSilver"
      },
      "number": "2",
      "artist": "Kouki Saitou",
      "flavorText": "When it plays in water, it rolls up its elongated ears to prevent their insides from getting wet.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss1/2.png",
        "large": "https://images.pokemontcg.io/hgss1/2_hires.png"
      },
      "marketPrice": 9.66,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 6,
            "mid": 11.78,
            "high": 102.9,
            "market": 9.66,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 4.25,
            "mid": 4.41,
            "high": 5.99,
            "market": 9.5,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "det1-2",
      "name": "Ludicolo",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "140",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "det1",
        "name": "Detective Pikachu",
        "series": "Sun & Moon"
      },
      "number": "2",
      "artist": "Framestore",
      "flavorText": "If it hears festive music, all its muscles fill with energy. It can't help breaking out into a dance.",
      "images": {
        "small": "https://images.pokemontcg.io/det1/2.png",
        "large": "https://images.pokemontcg.io/det1/2_hires.png"
      },
      "marketPrice": 1.03,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/det1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 0.48,
            "mid": 1,
            "high": 18.2,
            "market": 1.03,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm9-2",
      "name": "Weedle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "40",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm9",
        "name": "Team Up",
        "series": "Sun & Moon"
      },
      "number": "2",
      "artist": "Shibuzoh.",
      "flavorText": "Often found in forests and grasslands. It has a sharp, toxic barb of around two inches on top of its head.",
      "images": {
        "small": "https://images.pokemontcg.io/sm9/2.png",
        "large": "https://images.pokemontcg.io/sm9/2_hires.png"
      },
      "marketPrice": 0.28,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm9-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.1,
            "mid": 0.3,
            "high": 19.98,
            "market": 0.28,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 1.25,
            "mid": 2.89,
            "high": 10,
            "market": 1.98,
            "directLow": 4.89
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex12-2",
      "name": "Aggron",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "110",
      "types": [
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex12",
        "name": "Legend Maker",
        "series": "EX"
      },
      "number": "2",
      "artist": "Hisao Nakamura",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex12/2.png",
        "large": "https://images.pokemontcg.io/ex12/2_hires.png"
      },
      "marketPrice": 25.55,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex12-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 25.3,
            "mid": 53.15,
            "high": 279.5,
            "market": 25.55,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 75.45,
            "mid": 199.99,
            "high": 499.9,
            "market": 58.52,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex7-2",
      "name": "Dark Ampharos",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "120",
      "types": [
        "Lightning",
        "Darkness"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex7",
        "name": "Team Rocket Returns",
        "series": "EX"
      },
      "number": "2",
      "artist": "Emi Miwa",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex7/2.png",
        "large": "https://images.pokemontcg.io/ex7/2_hires.png"
      },
      "marketPrice": 108.7,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex7-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 64,
            "mid": 123.5,
            "high": 999.9,
            "market": 108.7,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 149.99,
            "mid": 325,
            "high": 333.93,
            "market": 129.66,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ru1-2",
      "name": "Cherrim",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "ru1",
        "name": "Pok\xE9mon Rumble",
        "series": "Other"
      },
      "number": "2",
      "artist": "Pokemon Rumble",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ru1/2.png",
        "large": "https://images.pokemontcg.io/ru1/2_hires.png"
      },
      "marketPrice": 89.99,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ru1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 51.84,
            "mid": 129.96,
            "high": 902.88,
            "market": 89.99,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "mcd19-2",
      "name": "Alolan Exeggutor",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "160",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "mcd19",
        "name": "McDonald's Collection 2019",
        "series": "Other"
      },
      "number": "2",
      "artist": "Satoshi Shirai",
      "flavorText": "As it grew taller and taller, it outgrew its reliance on psychic powers, while within it awakened the power of the sleeping dragon.",
      "images": {
        "small": "https://images.pokemontcg.io/mcd19/2.png",
        "large": "https://images.pokemontcg.io/mcd19/2_hires.png"
      },
      "marketPrice": 7.21,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/mcd19-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 3.6,
            "mid": 7.05,
            "high": 129.98,
            "market": 7.21,
            "directLow": 129.98
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy5-2",
      "name": "Kakuna",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Uncommon",
      "set": {
        "id": "xy5",
        "name": "Primal Clash",
        "series": "XY"
      },
      "number": "2",
      "artist": "Kagemaru Himeno",
      "flavorText": "While awaiting evolution, it hides from predators under leaves and in nooks of branches.",
      "images": {
        "small": "https://images.pokemontcg.io/xy5/2.png",
        "large": "https://images.pokemontcg.io/xy5/2_hires.png"
      },
      "marketPrice": 0.2,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy5-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.05,
            "mid": 0.24,
            "high": 1e3,
            "market": 0.2,
            "directLow": 0.12
          },
          "reverseHolofoil": {
            "low": 0.2,
            "mid": 0.5,
            "high": 19.98,
            "market": 0.51,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy11-1",
      "name": "Tangela",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "xy11",
        "name": "Steam Siege",
        "series": "XY"
      },
      "number": "1",
      "artist": "OOYAMA",
      "flavorText": "It tangles any moving thing with its vines. Their subtle shaking is ticklish if you get ensnared.",
      "images": {
        "small": "https://images.pokemontcg.io/xy11/1.png",
        "large": "https://images.pokemontcg.io/xy11/1_hires.png"
      },
      "marketPrice": 0.23,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy11-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.01,
            "mid": 0.23,
            "high": 1e3,
            "market": 0.23,
            "directLow": 0.1
          },
          "reverseHolofoil": {
            "low": 0.1,
            "mid": 0.43,
            "high": 19.98,
            "market": 0.46,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex14-1",
      "name": "Banette",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "70",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex14",
        "name": "Crystal Guardians",
        "series": "EX"
      },
      "number": "1",
      "artist": "Kyoko Umemoto",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex14/1.png",
        "large": "https://images.pokemontcg.io/ex14/1_hires.png"
      },
      "marketPrice": 13.41,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex14-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 19.76,
            "mid": 24.49,
            "high": 150,
            "market": 13.41,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 26.5,
            "mid": 50.59,
            "high": 4999.9,
            "market": 30.5,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm12-1",
      "name": "Venusaur & Snivy-GX",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "hp": "270",
      "types": [
        "Grass"
      ],
      "rarity": "Rare Holo GX",
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "Mitsuhiro Arita",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/sm12/1.png",
        "large": "https://images.pokemontcg.io/sm12/1_hires.png"
      },
      "marketPrice": 28.46,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm12-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 17.57,
            "mid": 29.78,
            "high": 191.63,
            "market": 28.46,
            "directLow": 28.99
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw1-1",
      "name": "Snivy",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw1",
        "name": "Black & White",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Kagemaru Himeno",
      "flavorText": "They photosynthesize by bathing their tails in sunlight. When they are not feeling well, their tails droop.",
      "images": {
        "small": "https://images.pokemontcg.io/bw1/1.png",
        "large": "https://images.pokemontcg.io/bw1/1_hires.png"
      },
      "marketPrice": 0.37,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.08,
            "mid": 0.32,
            "high": 2.22,
            "market": 0.37,
            "directLow": 0.13
          },
          "reverseHolofoil": {
            "low": 0.75,
            "mid": 3.5,
            "high": 99.87,
            "market": 1.38,
            "directLow": 99.87
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm115-1",
      "name": "Caterpie",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm115",
        "name": "Hidden Fates",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "tetsuya koizumi",
      "flavorText": "Perhaps because it would like to grow up quickly, it has a voracious appetite, eating a hundred leaves a day.",
      "images": {
        "small": "https://images.pokemontcg.io/sm115/1.png",
        "large": "https://images.pokemontcg.io/sm115/1_hires.png"
      },
      "marketPrice": 0.21,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm115-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.01,
            "mid": 0.2,
            "high": 19.24,
            "market": 0.21,
            "directLow": 0.06
          },
          "reverseHolofoil": {
            "low": 0.14,
            "mid": 0.41,
            "high": 19.98,
            "market": 0.42,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "si1-1",
      "name": "Mew",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "30",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare",
      "set": {
        "id": "si1",
        "name": "Southern Islands",
        "series": "Other"
      },
      "number": "1",
      "artist": "Keiko Fukuyama",
      "flavorText": "This Pok\xE9mon's body is covered by fine hairs that can be seen only under a microscope.",
      "images": {
        "small": "https://images.pokemontcg.io/si1/1.png",
        "large": "https://images.pokemontcg.io/si1/1_hires.png"
      },
      "marketPrice": 482.71,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/si1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "reverseHolofoil": {
            "low": 276.79,
            "mid": 423,
            "high": 665,
            "market": 482.71,
            "directLow": 579.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dp1-1",
      "name": "Dialga",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "90",
      "types": [
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dp1",
        "name": "Diamond & Pearl",
        "series": "Diamond & Pearl"
      },
      "number": "1",
      "artist": "Nakaoka",
      "flavorText": "It has the power to control time. It appears in Sinnoh-region myths as an ancient deity.",
      "images": {
        "small": "https://images.pokemontcg.io/dp1/1.png",
        "large": "https://images.pokemontcg.io/dp1/1_hires.png"
      },
      "marketPrice": 41.46,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dp1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 17.19,
            "mid": 40,
            "high": 455.2,
            "market": 41.46,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 6,
            "mid": 20.73,
            "high": 309.4,
            "market": 26.42,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm3-1",
      "name": "Caterpie",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm3",
        "name": "Burning Shadows",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "Sekio",
      "flavorText": "When attacked by bird Pok\xE9mon, it resists by releasing a terrifically strong odor from its antennae, but it often becomes their prey.",
      "images": {
        "small": "https://images.pokemontcg.io/sm3/1.png",
        "large": "https://images.pokemontcg.io/sm3/1_hires.png"
      },
      "marketPrice": 0.26,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.02,
            "mid": 0.25,
            "high": 19.98,
            "market": 0.26,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.01,
            "mid": 0.5,
            "high": 19.88,
            "market": 0.49,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop7-1",
      "name": "Ampharos",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Lightning"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop7",
        "name": "POP Series 7",
        "series": "POP"
      },
      "number": "1",
      "artist": "Kouki Saitou",
      "flavorText": "The tip of its tail shines brightly. In the olden days, people sent signals using the tail's light.",
      "images": {
        "small": "https://images.pokemontcg.io/pop7/1.png",
        "large": "https://images.pokemontcg.io/pop7/1_hires.png"
      },
      "marketPrice": 14.16,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop7-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 15,
            "mid": 30.17,
            "high": 150,
            "market": 14.16,
            "directLow": null
          },
          "holofoil": {
            "low": 16.5,
            "mid": 25.99,
            "high": 299,
            "market": 25.41,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "gym2-1",
      "name": "Blaine's Arcanine",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "90",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "gym2",
        "name": "Gym Challenge",
        "series": "Gym"
      },
      "number": "1",
      "artist": "Ken Sugimori",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/gym2/1.png",
        "large": "https://images.pokemontcg.io/gym2/1_hires.png"
      },
      "marketPrice": 364.86,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/gym2-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 238.95,
            "mid": 399.99,
            "high": 2372.09,
            "market": 364.86,
            "directLow": null
          },
          "unlimitedHolofoil": {
            "low": 69.83,
            "mid": 89.99,
            "high": 1044.9,
            "market": 98.74,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "col1-1",
      "name": "Clefable",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "col1",
        "name": "Call of Legends",
        "series": "HeartGold & SoulSilver"
      },
      "number": "1",
      "artist": "sui",
      "flavorText": "With its acute hearing, it can pick up sounds from far away. It usually hides in quiet places.",
      "images": {
        "small": "https://images.pokemontcg.io/col1/1.png",
        "large": "https://images.pokemontcg.io/col1/1_hires.png"
      },
      "marketPrice": 16.38,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/col1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 7.5,
            "mid": 11.65,
            "high": 116.5,
            "market": 16.38,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 12.64,
            "mid": 49.99,
            "high": 129.19,
            "market": 12.64,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex9-1",
      "name": "Blaziken",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "110",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex9",
        "name": "Emerald",
        "series": "EX"
      },
      "number": "1",
      "artist": "Midori Harada",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex9/1.png",
        "large": "https://images.pokemontcg.io/ex9/1_hires.png"
      },
      "marketPrice": 57.49,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex9-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 42.05,
            "mid": 65.98,
            "high": 636.32,
            "market": 57.49,
            "directLow": 65.98
          },
          "reverseHolofoil": {
            "low": 150,
            "mid": 175,
            "high": 199.99,
            "market": 185,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw10-1",
      "name": "Surskit",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw10",
        "name": "Plasma Blast",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Naoyo Kimura",
      "flavorText": "It appears as if it is skating on water. It draws prey with a sweet scent from the tip of its head.",
      "images": {
        "small": "https://images.pokemontcg.io/bw10/1.png",
        "large": "https://images.pokemontcg.io/bw10/1_hires.png"
      },
      "marketPrice": 0.23,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw10-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.05,
            "mid": 0.25,
            "high": 19.98,
            "market": 0.23,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.19,
            "mid": 0.69,
            "high": 19.98,
            "market": 0.76,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "swsh35-1",
      "name": "Venusaur V",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "V"
      ],
      "hp": "220",
      "types": [
        "Grass"
      ],
      "rarity": "Rare Holo V",
      "set": {
        "id": "swsh35",
        "name": "Champion's Path",
        "series": "Sword & Shield"
      },
      "number": "1",
      "artist": "PLANETA Mochizuki",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/swsh35/1.png",
        "large": "https://images.pokemontcg.io/swsh35/1_hires.png"
      },
      "marketPrice": 3.21,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/swsh35-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 1.5,
            "mid": 3.21,
            "high": 4320.99,
            "market": 3.21,
            "directLow": 2.54
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy7-1",
      "name": "Oddish",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "xy7",
        "name": "Ancient Origins",
        "series": "XY"
      },
      "number": "1",
      "artist": "MAHOU",
      "flavorText": 'Its scientific name is "Oddium Wanderus." At night, it is said to walk nearly 1,000 feet on its two roots.',
      "images": {
        "small": "https://images.pokemontcg.io/xy7/1.png",
        "large": "https://images.pokemontcg.io/xy7/1_hires.png"
      },
      "marketPrice": 0.29,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy7-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.01,
            "mid": 0.26,
            "high": 1e3,
            "market": 0.29,
            "directLow": 0.18
          },
          "reverseHolofoil": {
            "low": 0.24,
            "mid": 0.57,
            "high": 19.98,
            "market": 0.71,
            "directLow": 19.44
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm1-1",
      "name": "Caterpie",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm1",
        "name": "Sun & Moon",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "Kanako Eo",
      "flavorText": "When attacked by bird Pok\xE9mon, it resists by releasing a terrifically strong odor from its antennae, but it often becomes their prey.",
      "images": {
        "small": "https://images.pokemontcg.io/sm1/1.png",
        "large": "https://images.pokemontcg.io/sm1/1_hires.png"
      },
      "marketPrice": 0.2,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.03,
            "mid": 0.2,
            "high": 19.98,
            "market": 0.2,
            "directLow": 0.16
          },
          "reverseHolofoil": {
            "low": 0.15,
            "mid": 0.4,
            "high": 19.5,
            "market": 0.41,
            "directLow": 0.28
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex13-1",
      "name": "Armaldo \u03B4",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "110",
      "types": [
        "Fighting",
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex13",
        "name": "Holon Phantoms",
        "series": "EX"
      },
      "number": "1",
      "artist": "Masakazu Fukuda",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex13/1.png",
        "large": "https://images.pokemontcg.io/ex13/1_hires.png"
      },
      "marketPrice": 48.61,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex13-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 27.89,
            "mid": 65.48,
            "high": 449.9,
            "market": 48.61,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 371.66,
            "mid": 515.94,
            "high": 999.9,
            "market": 84,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dv1-2",
      "name": "Dratini",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "40",
      "types": [
        "Dragon"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dv1",
        "name": "Dragon Vault",
        "series": "Black & White"
      },
      "number": "2",
      "artist": "Naoki Saito",
      "flavorText": 'It is called the "Mirage Pok\xE9mon" because so few have seen it. Its shed skin has been found.',
      "images": {
        "small": "https://images.pokemontcg.io/dv1/2.png",
        "large": "https://images.pokemontcg.io/dv1/2_hires.png"
      },
      "marketPrice": 14.19,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dv1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 10,
            "mid": 13.51,
            "high": 135.12,
            "market": 14.19,
            "directLow": 17.7
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ecard2-H3",
      "name": "Ariados",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "70",
      "types": [
        "Grass"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ecard2",
        "name": "Aquapolis",
        "series": "E-Card"
      },
      "number": "H3",
      "artist": "Shin-ichi Yoshida",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ecard2/H3.png",
        "large": "https://images.pokemontcg.io/ecard2/H3_hires.png"
      },
      "marketPrice": 35,
      "tcgplayer": {},
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm12-2",
      "name": "Oddish",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon"
      },
      "number": "2",
      "artist": "Yumi",
      "flavorText": "During the day, it stays in the cold underground to avoid the sun. It grows by bathing in moonlight.",
      "images": {
        "small": "https://images.pokemontcg.io/sm12/2.png",
        "large": "https://images.pokemontcg.io/sm12/2_hires.png"
      },
      "marketPrice": 0.29,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm12-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.1,
            "mid": 0.28,
            "high": 19.98,
            "market": 0.29,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.61,
            "mid": 1.63,
            "high": 19.98,
            "market": 1.42,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex9-2",
      "name": "Deoxys",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "70",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex9",
        "name": "Emerald",
        "series": "EX"
      },
      "number": "2",
      "artist": "Hironobu Yoshida",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex9/2.png",
        "large": "https://images.pokemontcg.io/ex9/2_hires.png"
      },
      "marketPrice": 129.98,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex9-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 55,
            "mid": 93.11,
            "high": 131.22,
            "market": 129.98,
            "directLow": null
          },
          "holofoil": {
            "low": 150,
            "mid": 185,
            "high": 1009.9,
            "market": 89.63,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 299.99,
            "mid": 2099.99,
            "high": 3899.99,
            "market": 202.08,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw1-2",
      "name": "Snivy",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw1",
        "name": "Black & White",
        "series": "Black & White"
      },
      "number": "2",
      "artist": "5ban Graphics",
      "flavorText": "They photosynthesize by bathing their tails in sunlight. When they are not feeling well, their tails droop.",
      "images": {
        "small": "https://images.pokemontcg.io/bw1/2.png",
        "large": "https://images.pokemontcg.io/bw1/2_hires.png"
      },
      "marketPrice": 0.5,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.18,
            "mid": 0.38,
            "high": 17.92,
            "market": 0.5,
            "directLow": 0.22
          },
          "reverseHolofoil": {
            "low": 4,
            "mid": 19.84,
            "high": 79.8,
            "market": 4.65,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base4-3",
      "name": "Chansey",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "120",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base4",
        "name": "Base Set 2",
        "series": "Base"
      },
      "number": "3",
      "artist": "Ken Sugimori",
      "flavorText": "A rare and elusive Pok\xE9mon that is said to bring happiness to those who manage to catch it.",
      "images": {
        "small": "https://images.pokemontcg.io/base4/3.png",
        "large": "https://images.pokemontcg.io/base4/3_hires.png"
      },
      "marketPrice": 21.11,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base4-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 12.35,
            "mid": 16.11,
            "high": 187.26,
            "market": 21.11,
            "directLow": 179.99
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ru1-3",
      "name": "Ninetales",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "90",
      "types": [
        "Fire"
      ],
      "rarity": "Rare",
      "set": {
        "id": "ru1",
        "name": "Pok\xE9mon Rumble",
        "series": "Other"
      },
      "number": "3",
      "artist": "Pokemon Rumble",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ru1/3.png",
        "large": "https://images.pokemontcg.io/ru1/3_hires.png"
      },
      "marketPrice": 342.42,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ru1-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 375.02,
            "mid": 1062.51,
            "high": 1750,
            "market": 342.42,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy5-3",
      "name": "Beedrill",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "120",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "xy5",
        "name": "Primal Clash",
        "series": "XY"
      },
      "number": "3",
      "artist": "Kouki Saitou",
      "flavorText": "May appear in a swarm. Flies at violent speeds, all the while stabbing with the toxic stinger on its rear.",
      "images": {
        "small": "https://images.pokemontcg.io/xy5/3.png",
        "large": "https://images.pokemontcg.io/xy5/3_hires.png"
      },
      "marketPrice": 0.48,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy5-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.1,
            "mid": 0.46,
            "high": 1.69,
            "market": 0.48,
            "directLow": 0.69
          },
          "reverseHolofoil": {
            "low": 0.2,
            "mid": 0.77,
            "high": 19.98,
            "market": 0.84,
            "directLow": 1.49
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop6-3",
      "name": "Manaphy",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "70",
      "types": [
        "Water"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop6",
        "name": "POP Series 6",
        "series": "POP"
      },
      "number": "3",
      "artist": "Atsuko Nishida",
      "flavorText": "Born on a cold seafloor, it will swim great distances to return to its birthplace.",
      "images": {
        "small": "https://images.pokemontcg.io/pop6/3.png",
        "large": "https://images.pokemontcg.io/pop6/3_hires.png"
      },
      "marketPrice": 5.15,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop6-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 1.38,
            "mid": 6.65,
            "high": 76.4,
            "market": 5.15,
            "directLow": null
          },
          "holofoil": {
            "low": 7.25,
            "mid": 11.59,
            "high": 17,
            "market": 9.55,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "si1-2",
      "name": "Pidgeot",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "70",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare",
      "set": {
        "id": "si1",
        "name": "Southern Islands",
        "series": "Other"
      },
      "number": "2",
      "artist": "Keiko Fukuyama",
      "flavorText": "This Pok\xE9mon searches for food while flying at Mach 2. Its large claws make fearsome weapons.",
      "images": {
        "small": "https://images.pokemontcg.io/si1/2.png",
        "large": "https://images.pokemontcg.io/si1/2_hires.png"
      },
      "marketPrice": 42.67,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/si1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 34.19,
            "mid": 44.9,
            "high": 419.9,
            "market": 42.67,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex11-3",
      "name": "Dragonite \u03B4",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "100",
      "types": [
        "Lightning",
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex11",
        "name": "Delta Species",
        "series": "EX"
      },
      "number": "3",
      "artist": "Ryo Ueda",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex11/3.png",
        "large": "https://images.pokemontcg.io/ex11/3_hires.png"
      },
      "marketPrice": 269.95,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex11-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 445,
            "mid": 589.49,
            "high": 599.99,
            "market": 269.95,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 2e3,
            "mid": 2e3,
            "high": 2e3,
            "market": 399.95,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl3-3",
      "name": "Drifblim FB",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "SP"
      ],
      "hp": "80",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl3",
        "name": "Supreme Victors",
        "series": "Platinum"
      },
      "number": "3",
      "artist": "Lee HyunJung",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl3/3.png",
        "large": "https://images.pokemontcg.io/pl3/3_hires.png"
      },
      "marketPrice": 7.46,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl3-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 4.05,
            "mid": 8.39,
            "high": 79,
            "market": 7.46,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 3.99,
            "mid": 7.22,
            "high": 100,
            "market": 7.23,
            "directLow": 7.21
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base3-3",
      "name": "Ditto",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base3",
        "name": "Fossil",
        "series": "Base"
      },
      "number": "3",
      "artist": "Keiji Kinebuchi",
      "flavorText": "Capable of copying an enemy's genetic code to instantly transform itself into a duplicate of the enemy.",
      "images": {
        "small": "https://images.pokemontcg.io/base3/3.png",
        "large": "https://images.pokemontcg.io/base3/3_hires.png"
      },
      "marketPrice": 113.47,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base3-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 94,
            "mid": 126,
            "high": 499.52,
            "market": 113.47,
            "directLow": 499.52
          },
          "unlimitedHolofoil": {
            "low": 28.73,
            "mid": 39.72,
            "high": 474.11,
            "market": 42.43,
            "directLow": 162.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "hgss1-3",
      "name": "Clefable",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss1",
        "name": "HeartGold & SoulSilver",
        "series": "HeartGold & SoulSilver"
      },
      "number": "3",
      "artist": "Masakazu Fukuda",
      "flavorText": "With its acute hearing, it can pick up sounds from far away. It usually hides in quiet places.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss1/3.png",
        "large": "https://images.pokemontcg.io/hgss1/3_hires.png"
      },
      "marketPrice": 9.83,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss1-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 6.06,
            "mid": 9.61,
            "high": 69.8,
            "market": 9.83,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 5,
            "mid": 204.14,
            "high": 206.2,
            "market": 8.99,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex13-2",
      "name": "Cradily \u03B4",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "100",
      "types": [
        "Darkness",
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex13",
        "name": "Holon Phantoms",
        "series": "EX"
      },
      "number": "2",
      "artist": "Kouki Saitou",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex13/2.png",
        "large": "https://images.pokemontcg.io/ex13/2_hires.png"
      },
      "marketPrice": 21.05,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex13-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 14,
            "mid": 24.5,
            "high": 299.94,
            "market": 21.05,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 73.16,
            "mid": 266.53,
            "high": 459.9,
            "market": 30.87,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "hgss4-3",
      "name": "Celebi",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "70",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss4",
        "name": "HS\u2014Triumphant",
        "series": "HeartGold & SoulSilver"
      },
      "number": "3",
      "artist": "Shin Nagasawa",
      "flavorText": "This Pok\xE9mon wanders across time. Grass and trees flourish in the forests in which it has appeared.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss4/3.png",
        "large": "https://images.pokemontcg.io/hgss4/3_hires.png"
      },
      "marketPrice": 23.42,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss4-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 22.49,
            "mid": 27.05,
            "high": 223,
            "market": 23.42,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 17.75,
            "mid": 34.5,
            "high": 499.9,
            "market": 22.79,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy7-2",
      "name": "Gloom",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Uncommon",
      "set": {
        "id": "xy7",
        "name": "Ancient Origins",
        "series": "XY"
      },
      "number": "2",
      "artist": "Masakazu Fukuda",
      "flavorText": "The honey it drools from its mouth smells so atrocious, it can curl noses more than a mile away.",
      "images": {
        "small": "https://images.pokemontcg.io/xy7/2.png",
        "large": "https://images.pokemontcg.io/xy7/2_hires.png"
      },
      "marketPrice": 0.07,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy7-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.03,
            "mid": 0.27,
            "high": 1e3,
            "market": 0.07,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.25,
            "mid": 0.58,
            "high": 24.99,
            "market": 0.53,
            "directLow": 0.53
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw10-2",
      "name": "Masquerain",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1",
        "Team Plasma"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "bw10",
        "name": "Plasma Blast",
        "series": "Black & White"
      },
      "number": "2",
      "artist": "5ban Graphics",
      "flavorText": "Its antennae have eye patterns on them. Its four wings enable it to hover and fly in any direction.",
      "images": {
        "small": "https://images.pokemontcg.io/bw10/2.png",
        "large": "https://images.pokemontcg.io/bw10/2_hires.png"
      },
      "marketPrice": 0.57,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw10-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.25,
            "mid": 0.55,
            "high": 18.9,
            "market": 0.57,
            "directLow": 0.25
          },
          "reverseHolofoil": {
            "low": 0.35,
            "mid": 1,
            "high": 19.98,
            "market": 1.16,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex7-3",
      "name": "Dark Crobat",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "90",
      "types": [
        "Grass",
        "Darkness"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex7",
        "name": "Team Rocket Returns",
        "series": "EX"
      },
      "number": "3",
      "artist": "Kyoko Koizumi",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex7/3.png",
        "large": "https://images.pokemontcg.io/ex7/3_hires.png"
      },
      "marketPrice": 31.35,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex7-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 26.9,
            "mid": 179.99,
            "high": 1199.94,
            "market": 31.35,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 93.32,
            "mid": 189.99,
            "high": 1899.8,
            "market": 175.58,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex12-3",
      "name": "Cradily",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "100",
      "types": [
        "Grass"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex12",
        "name": "Legend Maker",
        "series": "EX"
      },
      "number": "3",
      "artist": "Hajime Kusajima",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex12/3.png",
        "large": "https://images.pokemontcg.io/ex12/3_hires.png"
      },
      "marketPrice": 11.37,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex12-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 9.24,
            "mid": 21.52,
            "high": 105.04,
            "market": 11.37,
            "directLow": 21.52
          },
          "reverseHolofoil": {
            "low": 8,
            "mid": 24.21,
            "high": 29.99,
            "market": 22.01,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "swsh35-2",
      "name": "Weedle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "swsh35",
        "name": "Champion's Path",
        "series": "Sword & Shield"
      },
      "number": "2",
      "artist": "Yuka Morii",
      "flavorText": "Its poison stinger is very powerful. Its bright-colored body is intended to warn off its enemies.",
      "images": {
        "small": "https://images.pokemontcg.io/swsh35/2.png",
        "large": "https://images.pokemontcg.io/swsh35/2_hires.png"
      },
      "marketPrice": 0.63,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/swsh35-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "reverseHolofoil": {
            "low": 0.19,
            "mid": 0.64,
            "high": 19.68,
            "market": 0.63,
            "directLow": null
          },
          "normal": {
            "low": 0.1,
            "mid": 0.34,
            "high": 2.99,
            "market": 0.29,
            "directLow": 0.3
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "gym2-2",
      "name": "Blaine's Charizard",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "100",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "gym2",
        "name": "Gym Challenge",
        "series": "Gym"
      },
      "number": "2",
      "artist": "Ken Sugimori",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/gym2/2.png",
        "large": "https://images.pokemontcg.io/gym2/2_hires.png"
      },
      "marketPrice": 699.99,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/gym2-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 696.69,
            "mid": 2e3,
            "high": 2099.99,
            "market": 699.99,
            "directLow": null
          },
          "unlimitedHolofoil": {
            "low": 438.99,
            "mid": 739.9,
            "high": 1499.99,
            "market": 597.59,
            "directLow": 999.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy2-3",
      "name": "Butterfree",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "xy2",
        "name": "Flashfire",
        "series": "XY"
      },
      "number": "3",
      "artist": "sui",
      "flavorText": "It loves the honey of flowers and can locate flower patches that have even tiny amounts of pollen.",
      "images": {
        "small": "https://images.pokemontcg.io/xy2/3.png",
        "large": "https://images.pokemontcg.io/xy2/3_hires.png"
      },
      "marketPrice": 0.75,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy2-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.4,
            "mid": 0.66,
            "high": 29.99,
            "market": 0.75,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.58,
            "mid": 1.49,
            "high": 19.98,
            "market": 1.44,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy11-2",
      "name": "Tangrowth",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "130",
      "types": [
        "Grass"
      ],
      "rarity": "Uncommon",
      "set": {
        "id": "xy11",
        "name": "Steam Siege",
        "series": "XY"
      },
      "number": "2",
      "artist": "kirisAki",
      "flavorText": "Its vines grow so profusely that, in the warm season, you can't even see its eyes.",
      "images": {
        "small": "https://images.pokemontcg.io/xy11/2.png",
        "large": "https://images.pokemontcg.io/xy11/2_hires.png"
      },
      "marketPrice": 0.14,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy11-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.03,
            "mid": 0.2,
            "high": 1e3,
            "market": 0.14,
            "directLow": 0.14
          },
          "reverseHolofoil": {
            "low": 0.28,
            "mid": 0.49,
            "high": 19.98,
            "market": 0.49,
            "directLow": 0.49
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "det1-3",
      "name": "Morelull",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "det1",
        "name": "Detective Pikachu",
        "series": "Sun & Moon"
      },
      "number": "3",
      "artist": "MPC Film",
      "flavorText": "It scatters its shining spores around itself. Even though they're dangerous, nighttime tours of forests where Morelull live are popular.",
      "images": {
        "small": "https://images.pokemontcg.io/det1/3.png",
        "large": "https://images.pokemontcg.io/det1/3_hires.png"
      },
      "marketPrice": 0.32,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/det1-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 0.07,
            "mid": 0.35,
            "high": 18.9,
            "market": 0.32,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex3-3",
      "name": "Crawdaunt",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Water"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex3",
        "name": "Dragon",
        "series": "EX"
      },
      "number": "3",
      "artist": "Hisao Nakamura",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex3/3.png",
        "large": "https://images.pokemontcg.io/ex3/3_hires.png"
      },
      "marketPrice": 9.67,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex3-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 7,
            "mid": 10.07,
            "high": 83,
            "market": 9.67,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 5.11,
            "mid": 20.25,
            "high": 70.45,
            "market": 11.44,
            "directLow": 70.45
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dv1-3",
      "name": "Dragonair",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "70",
      "types": [
        "Dragon"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dv1",
        "name": "Dragon Vault",
        "series": "Black & White"
      },
      "number": "3",
      "artist": "Hajime Kusajima",
      "flavorText": "If its body takes on an aura, the weather changes instantly. It is said to live in seas and lakes.",
      "images": {
        "small": "https://images.pokemontcg.io/dv1/3.png",
        "large": "https://images.pokemontcg.io/dv1/3_hires.png"
      },
      "marketPrice": 5.84,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dv1-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 3.94,
            "mid": 5.99,
            "high": 103.85,
            "market": 5.84,
            "directLow": 5.36
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm9-3",
      "name": "Weedle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm9",
        "name": "Team Up",
        "series": "Sun & Moon"
      },
      "number": "3",
      "artist": "SATOSHI NAKAI",
      "flavorText": "Often found in forests and grasslands. It has a sharp, toxic barb of around two inches on top of its head.",
      "images": {
        "small": "https://images.pokemontcg.io/sm9/3.png",
        "large": "https://images.pokemontcg.io/sm9/3_hires.png"
      },
      "marketPrice": 0.38,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm9-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "reverseHolofoil": {
            "low": 0.24,
            "mid": 0.45,
            "high": 19.98,
            "market": 0.38,
            "directLow": null
          },
          "normal": {
            "low": 0.03,
            "mid": 0.25,
            "high": 19.98,
            "market": 0.22,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop7-2",
      "name": "Gallade",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Fighting"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop7",
        "name": "POP Series 7",
        "series": "POP"
      },
      "number": "2",
      "artist": "Daisuke Ito",
      "flavorText": "A master of courtesy and swordsmanship, it fights using extending swords on it elbows.",
      "images": {
        "small": "https://images.pokemontcg.io/pop7/2.png",
        "large": "https://images.pokemontcg.io/pop7/2_hires.png"
      },
      "marketPrice": 50.73,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop7-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 9,
            "mid": 35,
            "high": 868.9,
            "market": 50.73,
            "directLow": null
          },
          "holofoil": {
            "low": 15,
            "mid": 32,
            "high": 320,
            "market": 32,
            "directLow": 29.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm1-2",
      "name": "Metapod",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Uncommon",
      "set": {
        "id": "sm1",
        "name": "Sun & Moon",
        "series": "Sun & Moon"
      },
      "number": "2",
      "artist": "Yuka Morii",
      "flavorText": "Its shell is filled with its soft innards. It doesn't move much because of the risk it might carelessly spill its innards out.",
      "images": {
        "small": "https://images.pokemontcg.io/sm1/2.png",
        "large": "https://images.pokemontcg.io/sm1/2_hires.png"
      },
      "marketPrice": 0.39,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.11,
            "mid": 0.42,
            "high": 19.98,
            "market": 0.39,
            "directLow": 0.25
          },
          "reverseHolofoil": {
            "low": 0.39,
            "mid": 0.9,
            "high": 19.98,
            "market": 0.9,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "mcd19-3",
      "name": "Magmar",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "80",
      "types": [
        "Fire"
      ],
      "rarity": "Rare",
      "set": {
        "id": "mcd19",
        "name": "McDonald's Collection 2019",
        "series": "Other"
      },
      "number": "3",
      "artist": "Yumi",
      "flavorText": "When angered, it spouts brilliant fire from all over its body. It doesn't calm down until its opponent has burned to ash.",
      "images": {
        "small": "https://images.pokemontcg.io/mcd19/3.png",
        "large": "https://images.pokemontcg.io/mcd19/3_hires.png"
      },
      "marketPrice": 10.46,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/mcd19-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 4.62,
            "mid": 6.5,
            "high": 113.3,
            "market": 10.46,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "col1-2",
      "name": "Deoxys",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "80",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "col1",
        "name": "Call of Legends",
        "series": "HeartGold & SoulSilver"
      },
      "number": "2",
      "artist": "Ryo Ueda",
      "flavorText": "DNA from a space virus mutated and became a Pok\xE9mon. It appears where auroras are seen.",
      "images": {
        "small": "https://images.pokemontcg.io/col1/2.png",
        "large": "https://images.pokemontcg.io/col1/2_hires.png"
      },
      "marketPrice": 39.58,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/col1-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 30.3,
            "mid": 65.5,
            "high": 509.9,
            "market": 39.58,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 26,
            "mid": 60,
            "high": 1500,
            "market": 59.99,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl1-3",
      "name": "Blaziken",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl1",
        "name": "Platinum",
        "series": "Platinum"
      },
      "number": "3",
      "artist": "Hajime Kusajima",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl1/3.png",
        "large": "https://images.pokemontcg.io/pl1/3_hires.png"
      },
      "marketPrice": 25.22,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl1-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 17.3,
            "mid": 24.99,
            "high": 259.9,
            "market": 25.22,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 13,
            "mid": 39.79,
            "high": 500,
            "market": 20.07,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm115-2",
      "name": "Metapod",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "90",
      "types": [
        "Grass"
      ],
      "rarity": "Uncommon",
      "set": {
        "id": "sm115",
        "name": "Hidden Fates",
        "series": "Sun & Moon"
      },
      "number": "2",
      "artist": "Shibuzoh.",
      "flavorText": "Its shell is filled with a thick liquid. All of the cells throughout its body are being rebuilt in preparation for evolution.",
      "images": {
        "small": "https://images.pokemontcg.io/sm115/2.png",
        "large": "https://images.pokemontcg.io/sm115/2_hires.png"
      },
      "marketPrice": 0.12,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm115-2",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.02,
            "mid": 0.21,
            "high": 2.99,
            "market": 0.12,
            "directLow": 0.05
          },
          "reverseHolofoil": {
            "low": 0.19,
            "mid": 0.44,
            "high": 19.06,
            "market": 0.43,
            "directLow": 0.3
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "gym1-3",
      "name": "Erika's Clefable",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "70",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "gym1",
        "name": "Gym Heroes",
        "series": "Gym"
      },
      "number": "3",
      "artist": "Atsuko Nishida",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/gym1/3.png",
        "large": "https://images.pokemontcg.io/gym1/3_hires.png"
      },
      "marketPrice": 81.39,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/gym1-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 79.13,
            "mid": 149.99,
            "high": 9999,
            "market": 81.39,
            "directLow": null
          },
          "unlimitedHolofoil": {
            "low": 38.99,
            "mid": 51.75,
            "high": 366.48,
            "market": 47.49,
            "directLow": 69.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dp3-3",
      "name": "Charizard",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dp3",
        "name": "Secret Wonders",
        "series": "Diamond & Pearl"
      },
      "number": "3",
      "artist": "Daisuke Ito",
      "flavorText": "It is said that CHARIZARD's fire burns hotter if it has experienced harsh battles.",
      "images": {
        "small": "https://images.pokemontcg.io/dp3/3.png",
        "large": "https://images.pokemontcg.io/dp3/3_hires.png"
      },
      "marketPrice": 137.72,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dp3-3",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 699.99,
            "mid": 799.99,
            "high": 1387.93,
            "market": 137.72,
            "directLow": 999.99
          },
          "reverseHolofoil": {
            "low": 449.99,
            "mid": 599.99,
            "high": 1802.88,
            "market": 165,
            "directLow": 449.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm2-1",
      "name": "Bellsprout",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm2",
        "name": "Guardians Rising",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "Aya Kusube",
      "flavorText": "Even though its body is extremely skinny, it is blindingly fast when catching its prey.",
      "images": {
        "small": "https://images.pokemontcg.io/sm2/1.png",
        "large": "https://images.pokemontcg.io/sm2/1_hires.png"
      },
      "marketPrice": 0.28,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm2-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.02,
            "mid": 0.25,
            "high": 19.98,
            "market": 0.28,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.2,
            "mid": 0.45,
            "high": 19.98,
            "market": 0.45,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base5-1",
      "name": "Dark Alakazam",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "60",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base5",
        "name": "Team Rocket",
        "series": "Base"
      },
      "number": "1",
      "artist": "Ken Sugimori",
      "flavorText": "Almost as if it were being controlled by something else, it never changes expressions, even in the middle of battle.",
      "images": {
        "small": "https://images.pokemontcg.io/base5/1.png",
        "large": "https://images.pokemontcg.io/base5/1_hires.png"
      },
      "marketPrice": 169.15,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base5-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "1stEditionHolofoil": {
            "low": 139.99,
            "mid": 167.02,
            "high": 1226.88,
            "market": 169.15,
            "directLow": null
          },
          "unlimitedHolofoil": {
            "low": 54.98,
            "mid": 80,
            "high": 9999,
            "market": 73.65,
            "directLow": 169.99
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy4-1",
      "name": "Venonat",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "xy4",
        "name": "Phantom Forces",
        "series": "XY"
      },
      "number": "1",
      "artist": "Sumiyoshi Kizuki",
      "flavorText": "Its big eyes are actually clusters of tiny eyes. At night, its kind is drawn by light.",
      "images": {
        "small": "https://images.pokemontcg.io/xy4/1.png",
        "large": "https://images.pokemontcg.io/xy4/1_hires.png"
      },
      "marketPrice": 0.29,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.05,
            "mid": 0.25,
            "high": 1e3,
            "market": 0.29,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.1,
            "mid": 0.57,
            "high": 19.98,
            "market": 0.58,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw11-1",
      "name": "Tangela",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "70",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw11",
        "name": "Legendary Treasures",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "kirisAki",
      "flavorText": "Many writhing vines cover it, so its true identity remains unknown. The blue vines grow its whole life long.",
      "images": {
        "small": "https://images.pokemontcg.io/bw11/1.png",
        "large": "https://images.pokemontcg.io/bw11/1_hires.png"
      },
      "marketPrice": 0.32,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw11-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.05,
            "mid": 0.3,
            "high": 19.98,
            "market": 0.32,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.59,
            "mid": 1.33,
            "high": 96.85,
            "market": 0.73,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex4-1",
      "name": "Team Aqua's Cacturne",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "80",
      "types": [
        "Grass",
        "Darkness"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex4",
        "name": "Team Magma vs Team Aqua",
        "series": "EX"
      },
      "number": "1",
      "artist": "K. Utsunomiya",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex4/1.png",
        "large": "https://images.pokemontcg.io/ex4/1_hires.png"
      },
      "marketPrice": 27.33,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 19.71,
            "mid": 31.36,
            "high": 250,
            "market": 27.33,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 15,
            "mid": 24.38,
            "high": 33.75,
            "market": 29.95,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw4-1",
      "name": "Pinsir",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "bw4",
        "name": "Next Destinies",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Masakazu Fukuda",
      "flavorText": "It grips prey with its pincers until the prey is torn in half. What it can't tear, it tosses far.",
      "images": {
        "small": "https://images.pokemontcg.io/bw4/1.png",
        "large": "https://images.pokemontcg.io/bw4/1_hires.png"
      },
      "marketPrice": 0.69,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.4,
            "mid": 0.69,
            "high": 1.95,
            "market": 0.69,
            "directLow": 0.5
          },
          "reverseHolofoil": {
            "low": 0.62,
            "mid": 1.22,
            "high": 19.98,
            "market": 0.95,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw9-1",
      "name": "Weedle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw9",
        "name": "Plasma Freeze",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Sumiyoshi Kizuki",
      "flavorText": "It eats its weight in leaves every day. It fends off attackers with the needle on its head.",
      "images": {
        "small": "https://images.pokemontcg.io/bw9/1.png",
        "large": "https://images.pokemontcg.io/bw9/1_hires.png"
      },
      "marketPrice": 0.32,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw9-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.19,
            "mid": 0.31,
            "high": 19.98,
            "market": 0.32,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.5,
            "mid": 1.5,
            "high": 25,
            "market": 1.51,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base1-1",
      "name": "Alakazam",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "80",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base1",
        "name": "Base",
        "series": "Base"
      },
      "number": "1",
      "artist": "Ken Sugimori",
      "flavorText": "Its brain can outperform a supercomputer. Its intelligence quotient is said to be 5000.",
      "images": {
        "small": "https://images.pokemontcg.io/base1/1.png",
        "large": "https://images.pokemontcg.io/base1/1_hires.png"
      },
      "marketPrice": 70.4,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 46.99,
            "mid": 69.09,
            "high": 9999,
            "market": 70.4,
            "directLow": 395
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop3-1",
      "name": "Blastoise",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "120",
      "types": [
        "Water"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop3",
        "name": "POP Series 3",
        "series": "POP"
      },
      "number": "1",
      "artist": "Mitsuhiro Arita",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pop3/1.png",
        "large": "https://images.pokemontcg.io/pop3/1_hires.png"
      },
      "marketPrice": 100,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 175,
            "mid": 225,
            "high": 275,
            "market": 100,
            "directLow": null
          },
          "holofoil": {
            "low": 59.99,
            "mid": 79.69,
            "high": 149.99,
            "market": 217.5,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dp4-1",
      "name": "Blaziken",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Fire"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dp4",
        "name": "Great Encounters",
        "series": "Diamond & Pearl"
      },
      "number": "1",
      "artist": "Kagemaru Himeno",
      "flavorText": "Flames spout from its wrists, enveloping its knuckles. Its punches scorch its foes.",
      "images": {
        "small": "https://images.pokemontcg.io/dp4/1.png",
        "large": "https://images.pokemontcg.io/dp4/1_hires.png"
      },
      "marketPrice": 23.17,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dp4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 23.64,
            "mid": 30.09,
            "high": 309.5,
            "market": 23.17,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 30,
            "mid": 31.41,
            "high": 550,
            "market": 38.29,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw7-1",
      "name": "Oddish",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw7",
        "name": "Boundaries Crossed",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Kanako Eo",
      "flavorText": "It often plants its root feet in the ground during the day and sows seeds as it walks about at night.",
      "images": {
        "small": "https://images.pokemontcg.io/bw7/1.png",
        "large": "https://images.pokemontcg.io/bw7/1_hires.png"
      },
      "marketPrice": 0.52,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw7-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.25,
            "mid": 0.52,
            "high": 19.98,
            "market": 0.52,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 8,
            "mid": 9.43,
            "high": 12.07,
            "market": 9.29,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "ex8-1",
      "name": "Altaria",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 1"
      ],
      "hp": "70",
      "types": [
        "Colorless"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "ex8",
        "name": "Deoxys",
        "series": "EX"
      },
      "number": "1",
      "artist": "Kyoko Umemoto",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/ex8/1.png",
        "large": "https://images.pokemontcg.io/ex8/1_hires.png"
      },
      "marketPrice": 6.65,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/ex8-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 396,
            "mid": 396,
            "high": 396,
            "market": 6.65,
            "directLow": null
          },
          "holofoil": {
            "low": 68.29,
            "mid": 419.9,
            "high": 499,
            "market": 64.72,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 25,
            "mid": 35,
            "high": 41.46,
            "market": 77.49,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw5-1",
      "name": "Bulbasaur",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw5",
        "name": "Dark Explorers",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Mitsuhiro Arita",
      "flavorText": "For some time after its birth, it grows by gaining nourishment from the seed on its back.",
      "images": {
        "small": "https://images.pokemontcg.io/bw5/1.png",
        "large": "https://images.pokemontcg.io/bw5/1_hires.png"
      },
      "marketPrice": 9.12,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw5-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 1.55,
            "mid": 7.96,
            "high": 43.49,
            "market": 9.12,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 15.98,
            "mid": 33,
            "high": 99.98,
            "market": 25.19,
            "directLow": 99.98
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop5-1",
      "name": "Ho-Oh",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "80",
      "types": [
        "Fire"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop5",
        "name": "POP Series 5",
        "series": "POP"
      },
      "number": "1",
      "artist": "Mitsuhiro Arita",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pop5/1.png",
        "large": "https://images.pokemontcg.io/pop5/1_hires.png"
      },
      "marketPrice": 20,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop5-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 37.29,
            "mid": 42.47,
            "high": 399.5,
            "market": 20,
            "directLow": null
          },
          "holofoil": {
            "low": 22.2,
            "mid": 52.73,
            "high": 749,
            "market": 59.63,
            "directLow": 52.73
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm5-1",
      "name": "Exeggcute",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm5",
        "name": "Ultra Prism",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "kawayoo",
      "flavorText": "Its six eggs use telepathy to communicate among themselves. It is believed to carry plant genes and the genes of other species.",
      "images": {
        "small": "https://images.pokemontcg.io/sm5/1.png",
        "large": "https://images.pokemontcg.io/sm5/1_hires.png"
      },
      "marketPrice": 0.07,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm5-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.01,
            "mid": 0.24,
            "high": 18.64,
            "market": 0.07,
            "directLow": 0.1
          },
          "reverseHolofoil": {
            "low": 0.24,
            "mid": 0.5,
            "high": 19.98,
            "market": 0.39,
            "directLow": 0.26
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy10-1",
      "name": "Shuckle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Uncommon",
      "set": {
        "id": "xy10",
        "name": "Fates Collide",
        "series": "XY"
      },
      "number": "1",
      "artist": "sui",
      "flavorText": "It stores Berries inside its shell. To avoid attacks, it hides beneath rocks and remains completely still.",
      "images": {
        "small": "https://images.pokemontcg.io/xy10/1.png",
        "large": "https://images.pokemontcg.io/xy10/1_hires.png"
      },
      "marketPrice": 0.33,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy10-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.1,
            "mid": 0.3,
            "high": 1e3,
            "market": 0.33,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.45,
            "mid": 1.11,
            "high": 19.98,
            "market": 1.08,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "sm8-1",
      "name": "Tangela",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "80",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "sm8",
        "name": "Lost Thunder",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "Ken Sugimori",
      "flavorText": "It tangles any moving thing with its vines. Their subtle shaking is ticklish if you get ensnared.",
      "images": {
        "small": "https://images.pokemontcg.io/sm8/1.png",
        "large": "https://images.pokemontcg.io/sm8/1_hires.png"
      },
      "marketPrice": 0.33,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/sm8-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.1,
            "mid": 0.35,
            "high": 19.98,
            "market": 0.33,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.51,
            "mid": 0.97,
            "high": 19.98,
            "market": 0.96,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "hgss2-1",
      "name": "Jirachi",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss2",
        "name": "HS\u2014Unleashed",
        "series": "HeartGold & SoulSilver"
      },
      "number": "1",
      "artist": "Wataru Kawahara",
      "flavorText": "Generations have believed that any wish written on a note on its head will come true when it awakens.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss2/1.png",
        "large": "https://images.pokemontcg.io/hgss2/1_hires.png"
      },
      "marketPrice": 26.04,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss2-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 15.49,
            "mid": 24.4,
            "high": 212.9,
            "market": 26.04,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 21.09,
            "mid": 22.39,
            "high": 45,
            "market": 27.26,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dpp-DP01",
      "name": "Turtwig",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Promo",
      "set": {
        "id": "dpp",
        "name": "DP Black Star Promos",
        "series": "Diamond & Pearl"
      },
      "number": "DP01",
      "artist": "Masakazu Fukuda",
      "flavorText": "Made from soil, the shell on its back hardens when it drinks water. It lives along lakes.",
      "images": {
        "small": "https://images.pokemontcg.io/dpp/DP01.png",
        "large": "https://images.pokemontcg.io/dpp/DP01_hires.png"
      },
      "marketPrice": 29.43,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dpp-DP01",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 25,
            "mid": 32.65,
            "high": 459.8,
            "market": 29.43,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "swsh1-1",
      "name": "Celebi V",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "V"
      ],
      "hp": "180",
      "types": [
        "Grass"
      ],
      "rarity": "Rare Holo V",
      "set": {
        "id": "swsh1",
        "name": "Sword & Shield",
        "series": "Sword & Shield"
      },
      "number": "1",
      "artist": "PLANETA Igarashi",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/swsh1/1.png",
        "large": "https://images.pokemontcg.io/swsh1/1_hires.png"
      },
      "marketPrice": 2.15,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/swsh1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 0.97,
            "mid": 2.14,
            "high": 49.11,
            "market": 2.15,
            "directLow": 3.97
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "basep-1",
      "name": "Pikachu",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Lightning"
      ],
      "rarity": "Promo",
      "set": {
        "id": "basep",
        "name": "Wizards Black Star Promos",
        "series": "Base"
      },
      "number": "1",
      "artist": "Keiji Kinebuchi",
      "flavorText": "When several of these Pok\xE9mon gather, their electricity could build and cause lightning storms.",
      "images": {
        "small": "https://images.pokemontcg.io/basep/1.png",
        "large": "https://images.pokemontcg.io/basep/1_hires.png"
      },
      "marketPrice": 2.5,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/basep-1",
        "updatedAt": "2023/03/27"
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "swsh4-1",
      "name": "Weedle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "40",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "swsh4",
        "name": "Vivid Voltage",
        "series": "Sword & Shield"
      },
      "number": "1",
      "artist": "sui",
      "flavorText": "Its poison stinger is very powerful. Its bright-colored body is intended to warn off its enemies.",
      "images": {
        "small": "https://images.pokemontcg.io/swsh4/1.png",
        "large": "https://images.pokemontcg.io/swsh4/1_hires.png"
      },
      "marketPrice": 0.05,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/swsh4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.01,
            "mid": 0.15,
            "high": 25.03,
            "market": 0.05,
            "directLow": 0.01
          },
          "reverseHolofoil": {
            "low": 0.05,
            "mid": 0.29,
            "high": 2.23,
            "market": 0.28,
            "directLow": 0.2
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy1-1",
      "name": "Venusaur-EX",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "EX"
      ],
      "hp": "180",
      "types": [
        "Grass"
      ],
      "rarity": "Rare Holo EX",
      "set": {
        "id": "xy1",
        "name": "XY",
        "series": "XY"
      },
      "number": "1",
      "artist": "Eske Yoshinob",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/xy1/1.png",
        "large": "https://images.pokemontcg.io/xy1/1_hires.png"
      },
      "marketPrice": 6.78,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 3.99,
            "mid": 6,
            "high": 62.49,
            "market": 6.78,
            "directLow": 62.42
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pop1-1",
      "name": "Blaziken",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "110",
      "types": [
        "Fire"
      ],
      "rarity": "Rare",
      "set": {
        "id": "pop1",
        "name": "POP Series 1",
        "series": "POP"
      },
      "number": "1",
      "artist": "Katsura Tabata",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pop1/1.png",
        "large": "https://images.pokemontcg.io/pop1/1_hires.png"
      },
      "marketPrice": 15.58,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pop1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 11.99,
            "mid": 64.95,
            "high": 115,
            "market": 15.58,
            "directLow": null
          },
          "holofoil": {
            "low": 10,
            "mid": 30,
            "high": 851.94,
            "market": 16.8,
            "directLow": 29.99
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "bw8-1",
      "name": "Turtwig",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "70",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "bw8",
        "name": "Plasma Storm",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Kouki Saitou",
      "flavorText": "The shell on its back is made of soil. On a very healthy Turtwig, the shell should feel moist.",
      "images": {
        "small": "https://images.pokemontcg.io/bw8/1.png",
        "large": "https://images.pokemontcg.io/bw8/1_hires.png"
      },
      "marketPrice": 0.37,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/bw8-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.2,
            "mid": 0.4,
            "high": 18.54,
            "market": 0.37,
            "directLow": 0.38
          },
          "reverseHolofoil": {
            "low": 9.25,
            "mid": 9.71,
            "high": 33.75,
            "market": 12.28,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "base6-1",
      "name": "Alakazam",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "80",
      "types": [
        "Psychic"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "base6",
        "name": "Legendary Collection",
        "series": "Other"
      },
      "number": "1",
      "artist": "Ken Sugimori",
      "flavorText": "Its brain can outperform a supercomputer. Its intelligence quotient is said to be 5000.",
      "images": {
        "small": "https://images.pokemontcg.io/base6/1.png",
        "large": "https://images.pokemontcg.io/base6/1_hires.png"
      },
      "marketPrice": 78.1,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/base6-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 59.48,
            "mid": 74.99,
            "high": 579.9,
            "market": 78.1,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 499.99,
            "mid": 799.99,
            "high": 850,
            "market": 142.2,
            "directLow": null
          }
        }
      },
      "trend": "+5.2%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    }
  ];
  var INITIAL_USER_BINDER = [
    {
      "id": "hgss4-1",
      "name": "Aggron",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "140",
      "types": [
        "Metal"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "hgss4",
        "name": "HS\u2014Triumphant",
        "series": "HeartGold & SoulSilver"
      },
      "number": "1",
      "artist": "Kagemaru Himeno",
      "flavorText": "You can tell its age by the length of its iron horns. It claims an entire mountain as its territory.",
      "images": {
        "small": "https://images.pokemontcg.io/hgss4/1.png",
        "large": "https://images.pokemontcg.io/hgss4/1_hires.png"
      },
      "marketPrice": 9.71,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/hgss4-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 6.19,
            "mid": 10,
            "high": 109.71,
            "market": 9.71,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 6.61,
            "mid": 24.99,
            "high": 250,
            "market": 17.84,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "xy5-1",
      "name": "Weedle",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "xy5",
        "name": "Primal Clash",
        "series": "XY"
      },
      "number": "1",
      "artist": "Midori Harada",
      "flavorText": "Its poison stinger is very powerful. Its bright-colored body is intended to warn off its enemies.",
      "images": {
        "small": "https://images.pokemontcg.io/xy5/1.png",
        "large": "https://images.pokemontcg.io/xy5/1_hires.png"
      },
      "marketPrice": 0.21,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/xy5-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "normal": {
            "low": 0.02,
            "mid": 0.21,
            "high": 1e3,
            "market": 0.21,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 0.25,
            "mid": 0.59,
            "high": 19.98,
            "market": 0.59,
            "directLow": 0.37
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl1-1",
      "name": "Ampharos",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Lightning"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl1",
        "name": "Platinum",
        "series": "Platinum"
      },
      "number": "1",
      "artist": "Atsuko Nishida",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl1/1.png",
        "large": "https://images.pokemontcg.io/pl1/1_hires.png"
      },
      "marketPrice": 29.98,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 23.99,
            "mid": 32,
            "high": 389.5,
            "market": 29.98,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 23.2,
            "mid": 38.86,
            "high": 249,
            "market": 23.75,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dp3-1",
      "name": "Ampharos",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Stage 2"
      ],
      "hp": "130",
      "types": [
        "Lightning"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dp3",
        "name": "Secret Wonders",
        "series": "Diamond & Pearl"
      },
      "number": "1",
      "artist": "Kouki Saitou",
      "flavorText": "The tip of its tail shines brightly. In the olden days, people sent signals using the tail's light.",
      "images": {
        "small": "https://images.pokemontcg.io/dp3/1.png",
        "large": "https://images.pokemontcg.io/dp3/1_hires.png"
      },
      "marketPrice": 42.56,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dp3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 37,
            "mid": 41.92,
            "high": 237.04,
            "market": 42.56,
            "directLow": 39.99
          },
          "reverseHolofoil": {
            "low": 25,
            "mid": 99.99,
            "high": 241.36,
            "market": 27.06,
            "directLow": 25
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "det1-1",
      "name": "Bulbasaur",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "60",
      "types": [
        "Grass"
      ],
      "rarity": "Common",
      "set": {
        "id": "det1",
        "name": "Detective Pikachu",
        "series": "Sun & Moon"
      },
      "number": "1",
      "artist": "MPC Film",
      "flavorText": "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pok\xE9mon.",
      "images": {
        "small": "https://images.pokemontcg.io/det1/1.png",
        "large": "https://images.pokemontcg.io/det1/1_hires.png"
      },
      "marketPrice": 0.93,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/det1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 0.2,
            "mid": 0.99,
            "high": 37.47,
            "market": 0.93,
            "directLow": 1.45
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "dv1-1",
      "name": "Dratini",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "40",
      "types": [
        "Dragon"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "dv1",
        "name": "Dragon Vault",
        "series": "Black & White"
      },
      "number": "1",
      "artist": "Masakazu Fukuda",
      "flavorText": 'It is called the "Mirage Pok\xE9mon" because so few have seen it. Its shed skin has been found.',
      "images": {
        "small": "https://images.pokemontcg.io/dv1/1.png",
        "large": "https://images.pokemontcg.io/dv1/1_hires.png"
      },
      "marketPrice": 4.23,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/dv1-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 2.72,
            "mid": 3.8,
            "high": 94.92,
            "market": 4.23,
            "directLow": 3.55
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "mcd19-1",
      "name": "Caterpie",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic"
      ],
      "hp": "50",
      "types": [
        "Grass"
      ],
      "rarity": "Rare",
      "set": {
        "id": "mcd19",
        "name": "McDonald's Collection 2019",
        "series": "Other"
      },
      "number": "1",
      "artist": "Sekio",
      "flavorText": "When attacked by bird Pok\xE9mon, it resists by releasing a terrifically strong odor from its antennae, but it often becomes their prey.",
      "images": {
        "small": "https://images.pokemontcg.io/mcd19/1.png",
        "large": "https://images.pokemontcg.io/mcd19/1_hires.png"
      },
      "marketPrice": 14.22,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/mcd19-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 6.19,
            "mid": 10.5,
            "high": 581.88,
            "market": 14.22,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    },
    {
      "id": "pl3-1",
      "name": "Absol G",
      "supertype": "Pok\xE9mon",
      "subtypes": [
        "Basic",
        "SP"
      ],
      "hp": "70",
      "types": [
        "Darkness"
      ],
      "rarity": "Rare Holo",
      "set": {
        "id": "pl3",
        "name": "Supreme Victors",
        "series": "Platinum"
      },
      "number": "1",
      "artist": "Yusuke Ishikawa",
      "flavorText": "",
      "images": {
        "small": "https://images.pokemontcg.io/pl3/1.png",
        "large": "https://images.pokemontcg.io/pl3/1_hires.png"
      },
      "marketPrice": 32.08,
      "tcgplayer": {
        "url": "https://prices.pokemontcg.io/tcgplayer/pl3-1",
        "updatedAt": "2026/08/08",
        "prices": {
          "holofoil": {
            "low": 27.83,
            "mid": 28,
            "high": 164.9,
            "market": 32.08,
            "directLow": null
          },
          "reverseHolofoil": {
            "low": 24.99,
            "mid": 98.05,
            "high": 403.66,
            "market": 42.5,
            "directLow": null
          }
        }
      },
      "trend": "+1.8%",
      "isTrendingUp": true,
      "condition": "Near Mint"
    }
  ];

  // src/services/pokemonApi.js
  var BASE_URL = "https://api.pokemontcg.io/v2";
  var cardCache = {};
  async function fetchLivePokemonCards(query = "", rarityFilter = "", typeFilter = "", page = 1, setFilter = "") {
    const cacheKey = `${query}_${rarityFilter}_${typeFilter}_${setFilter}_${page}`;
    if (cardCache[cacheKey]) {
      return cardCache[cacheKey];
    }
    try {
      let qParts = [];
      if (query.trim()) {
        qParts.push(`name:"*${query.trim()}*"`);
      }
      if (rarityFilter && rarityFilter !== "All") {
        qParts.push(`rarity:"${rarityFilter}"`);
      }
      if (typeFilter && typeFilter !== "All") {
        qParts.push(`types:"${typeFilter}"`);
      }
      if (setFilter && setFilter !== "All") {
        qParts.push(`set.id:"${setFilter}"`);
      }
      const qParam = qParts.length > 0 ? `&q=${encodeURIComponent(qParts.join(" "))}` : "";
      const url = `${BASE_URL}/cards?page=${page}&pageSize=60${qParam}&orderBy=-set.releaseDate`;
      const response = await fetch(url, {
        headers: {
          "Accept": "application/json"
        }
      });
      if (!response.ok) {
        throw new Error(`API HTTP error ${response.status}`);
      }
      const data = await response.json();
      if (data && data.data && data.data.length > 0) {
        const result = {
          cards: data.data.map((card) => formatCardData(card)),
          totalCount: data.totalCount || 20479,
          page: data.page || page,
          pageSize: data.pageSize || 60
        };
        cardCache[cacheKey] = result;
        return result;
      }
      const fallback = getFilteredMockCards(query, rarityFilter, typeFilter);
      return {
        cards: fallback,
        totalCount: fallback.length,
        page: 1,
        pageSize: 60
      };
    } catch (err) {
      console.warn("API fetch warning, using fallback catalog:", err);
      const fallback = getFilteredMockCards(query, rarityFilter, typeFilter);
      return {
        cards: fallback,
        totalCount: 20479,
        page: 1,
        pageSize: 60
      };
    }
  }
  async function fetchPokemonSets() {
    try {
      const res = await fetch(`${BASE_URL}/sets?pageSize=150&orderBy=-releaseDate`);
      if (!res.ok) return [];
      const json = await res.json();
      return json.data || [];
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
      if ((card.rarity || "").includes("Secret") || (card.rarity || "").includes("Special")) marketPrice = 145;
      else if ((card.rarity || "").includes("Holo") || (card.rarity || "").includes("Ultra")) marketPrice = 35;
      else marketPrice = 4.5;
    }
    return {
      id: card.id,
      name: card.name,
      supertype: card.supertype || "Pok\xE9mon",
      subtypes: card.subtypes || [],
      hp: card.hp || "90",
      types: card.types || ["Colorless"],
      rarity: card.rarity || "Rare",
      set: {
        id: card.set?.id || "base",
        name: card.set?.name || "Expansion",
        series: card.set?.series || "Series"
      },
      number: card.number || "1",
      artist: card.artist || "Official Illustrator",
      flavorText: card.flavorText || "",
      images: {
        small: card.images?.small || "https://images.pokemontcg.io/sv3pt5/183.png",
        large: card.images?.large || "https://images.pokemontcg.io/sv3pt5/183_hires.png"
      },
      tcgplayer: card.tcgplayer || {},
      marketPrice: parseFloat(marketPrice.toFixed(2)),
      trend: "+2.5%",
      isTrendingUp: true,
      condition: "Near Mint"
    };
  }
  function getFilteredMockCards(query, rarityFilter, typeFilter) {
    return INITIAL_FEATURED_CARDS.filter((card) => {
      const matchesQuery = !query || card.name.toLowerCase().includes(query.toLowerCase());
      const matchesRarity = !rarityFilter || rarityFilter === "All" || card.rarity.toLowerCase().includes(rarityFilter.toLowerCase());
      const matchesType = !typeFilter || typeFilter === "All" || card.types.includes(typeFilter);
      return matchesQuery && matchesRarity && matchesType;
    });
  }

  // src/components/Navbar.jsx
  var import_react = __toESM(__require("react"));
  function Navbar({ activeTab, setActiveTab, searchQuery, setSearchQuery, cartCount, walletBalance, openSellModal, openCart }) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "navbar-wrapper" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "container" }, /* @__PURE__ */ import_react.default.createElement("nav", { className: "navbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "brand-logo", onClick: () => setActiveTab("marketplace") }, /* @__PURE__ */ import_react.default.createElement("span", { className: "brand-text" }, "Pok\xE9", /* @__PURE__ */ import_react.default.createElement("span", { className: "brand-tag" }, "Vault"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-search-wrap" }, /* @__PURE__ */ import_react.default.createElement("i", { "data-lucide": "search", className: "nav-search-icon", style: { width: "16px", height: "16px" } }), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        className: "nav-search-input",
        placeholder: "Search...",
        value: searchQuery,
        onChange: (e) => setSearchQuery(e.target.value)
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-links" }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        className: `nav-btn ${activeTab === "marketplace" ? "active" : ""}`,
        onClick: () => setActiveTab("marketplace")
      },
      /* @__PURE__ */ import_react.default.createElement("i", { "data-lucide": "store", style: { width: "16px", height: "16px" } }),
      "Marketplace"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        className: `nav-btn ${activeTab === "trade" ? "active" : ""}`,
        onClick: () => setActiveTab("trade")
      },
      /* @__PURE__ */ import_react.default.createElement("i", { "data-lucide": "repeat", style: { width: "16px", height: "16px" } }),
      "Trade Hub"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        className: `nav-btn ${activeTab === "binder" ? "active" : ""}`,
        onClick: () => setActiveTab("binder")
      },
      /* @__PURE__ */ import_react.default.createElement("i", { "data-lucide": "book-open", style: { width: "16px", height: "16px" } }),
      "My Binder"
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { className: "btn-sell-trigger", onClick: openSellModal }, /* @__PURE__ */ import_react.default.createElement("i", { "data-lucide": "plus-circle", style: { width: "16px", height: "16px" } }), "Sell Card"), /* @__PURE__ */ import_react.default.createElement("div", { className: "wallet-badge", title: "Virtual Wallet Balance" }, /* @__PURE__ */ import_react.default.createElement("i", { "data-lucide": "wallet", style: { width: "16px", height: "16px" } }), "$", walletBalance.toFixed(2)), /* @__PURE__ */ import_react.default.createElement("button", { className: "cart-trigger-btn", onClick: openCart, title: "Shopping Cart" }, /* @__PURE__ */ import_react.default.createElement("i", { "data-lucide": "shopping-bag", style: { width: "18px", height: "18px" } }), cartCount > 0 && /* @__PURE__ */ import_react.default.createElement("span", { className: "cart-count" }, cartCount))))));
  }

  // src/components/Marketplace.jsx
  var import_react3 = __toESM(__require("react"));

  // src/components/CardItem.jsx
  var import_react2 = __toESM(__require("react"));
  function CardItem({ card, onInspect, onBuy, onTrade }) {
    const price = card.marketPrice || 12.5;
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "poke-card-container" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "poke-card-art-wrap", onClick: () => onInspect && onInspect(card) }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "rarity-badge" }, card.rarity || "Rare"), /* @__PURE__ */ import_react2.default.createElement(
      "img",
      {
        src: card.images?.small || card.images?.large,
        alt: card.name,
        className: "poke-card-art",
        loading: "lazy"
      }
    )), /* @__PURE__ */ import_react2.default.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" } }, /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("h4", { className: "poke-card-name" }, card.name), /* @__PURE__ */ import_react2.default.createElement("div", { className: "poke-card-set" }, card.set?.name || "Expansion", " \u2022 #", card.number || "1")), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "poke-card-footer" }, /* @__PURE__ */ import_react2.default.createElement("span", { style: { fontSize: "0.7rem", color: "var(--text-dim)" } }, "TCG Market"), /* @__PURE__ */ import_react2.default.createElement("span", { className: "price-text" }, "$", price.toFixed(2))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "card-actions-bar" }, /* @__PURE__ */ import_react2.default.createElement("button", { className: "btn-card-action", onClick: () => onTrade && onTrade(card) }, "Trade"), /* @__PURE__ */ import_react2.default.createElement("button", { className: "btn-card-action btn-card-buy", onClick: () => onBuy && onBuy(card) }, "Buy")))));
  }

  // src/components/Marketplace.jsx
  function Marketplace({ cards, totalCount, page, setPage, isLoading, onInspect, onBuy, onTrade, selectedCategory, setSelectedCategory, selectedType, setSelectedType, selectedSet, setSelectedSet, sortBy, setSortBy }) {
    const [setsList, setSetsList] = (0, import_react3.useState)([]);
    const rarities = ["All", "Rare Holo", "Ultra Rare", "Secret Rare", "Special Illustration Rare", "Illustration Rare", "Common", "Uncommon"];
    const types = ["All", "Fire", "Water", "Lightning", "Grass", "Psychic", "Dragon", "Darkness", "Colorless"];
    (0, import_react3.useEffect)(() => {
      fetchPokemonSets().then((sets) => {
        setSetsList(sets);
      });
    }, []);
    const groupedSets = setsList.reduce((acc, s) => {
      const series = s.series || "Other Expansion Collections";
      if (!acc[series]) acc[series] = [];
      acc[series].push(s);
      return acc;
    }, {});
    const totalPages = Math.ceil(totalCount / 60);
    return /* @__PURE__ */ import_react3.default.createElement("main", { className: "container" }, /* @__PURE__ */ import_react3.default.createElement("section", { className: "filter-toolbar" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "filter-row", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.2rem", alignItems: "end" } }, /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.4rem" } }, /* @__PURE__ */ import_react3.default.createElement("label", { style: { fontSize: "0.75rem", fontWeight: "800", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" } }, "Collection Era"), /* @__PURE__ */ import_react3.default.createElement(
      "select",
      {
        className: "select-control",
        style: { width: "100%" },
        value: selectedSet,
        onChange: (e) => {
          setSelectedSet(e.target.value);
          setPage(1);
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("option", { value: "All" }, "All Expansion Sets"),
      Object.keys(groupedSets).map((seriesName) => /* @__PURE__ */ import_react3.default.createElement("optgroup", { key: seriesName, label: `--- ${seriesName} ---` }, groupedSets[seriesName].map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.id, value: s.id }, s.name))))
    )), /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.4rem" } }, /* @__PURE__ */ import_react3.default.createElement("label", { style: { fontSize: "0.75rem", fontWeight: "800", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" } }, "Card Rarity"), /* @__PURE__ */ import_react3.default.createElement(
      "select",
      {
        className: "select-control",
        style: { width: "100%" },
        value: selectedCategory,
        onChange: (e) => {
          setSelectedCategory(e.target.value);
          setPage(1);
        }
      },
      rarities.map((r) => /* @__PURE__ */ import_react3.default.createElement("option", { key: r, value: r }, r))
    )), /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.4rem" } }, /* @__PURE__ */ import_react3.default.createElement("label", { style: { fontSize: "0.75rem", fontWeight: "800", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" } }, "Sort Market Order"), /* @__PURE__ */ import_react3.default.createElement(
      "select",
      {
        className: "select-control",
        style: { width: "100%" },
        value: sortBy,
        onChange: (e) => setSortBy(e.target.value)
      },
      /* @__PURE__ */ import_react3.default.createElement("option", { value: "price-desc" }, "Market Price: High to Low"),
      /* @__PURE__ */ import_react3.default.createElement("option", { value: "price-asc" }, "Market Price: Low to High"),
      /* @__PURE__ */ import_react3.default.createElement("option", { value: "name" }, "Card Name (A - Z)")
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { style: { height: "1px", background: "#1a1a1a", margin: "0.4rem 0" } }), /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "0.8rem", flexWrap: "wrap" } }, /* @__PURE__ */ import_react3.default.createElement("span", { style: { fontSize: "0.75rem", fontWeight: "800", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" } }, "Elemental Type:"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "type-filter-pills", style: { flex: 1 } }, types.map((t) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: t,
        className: `type-pill ${selectedType === t ? "active" : ""}`,
        onClick: () => {
          setSelectedType(t);
          setPage(1);
        }
      },
      t
    ))))), isLoading ? /* @__PURE__ */ import_react3.default.createElement("div", { style: { textAlign: "center", padding: "4rem 0", color: "#fff" } }, /* @__PURE__ */ import_react3.default.createElement("p", { style: { color: "var(--text-muted)" } }, "Loading cards from collection database...")) : cards.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { style: { textAlign: "center", padding: "4rem 0", background: "var(--bg-surface)", borderRadius: "12px", border: "1px solid var(--border-color)" } }, /* @__PURE__ */ import_react3.default.createElement("h3", { style: { color: "#fff" } }, "No cards found for this selection"), /* @__PURE__ */ import_react3.default.createElement("p", { style: { color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "0.5rem" } }, "Try clearing your search query, expansion set, or rarity filter.")) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("section", { className: "cards-grid" }, cards.map((card) => /* @__PURE__ */ import_react3.default.createElement(
      CardItem,
      {
        key: card.id,
        card,
        onInspect,
        onBuy,
        onTrade
      }
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", margin: "2rem 0 4rem 0" } }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        disabled: page <= 1,
        onClick: () => {
          setPage(page - 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        style: {
          background: page <= 1 ? "rgba(255,255,255,0.03)" : "#ffffff",
          color: page <= 1 ? "var(--text-dim)" : "#000000",
          border: "none",
          padding: "0.6rem 1.2rem",
          borderRadius: "8px",
          fontWeight: "800",
          cursor: page <= 1 ? "not-allowed" : "pointer"
        }
      },
      "\u2190 Previous Page"
    ), /* @__PURE__ */ import_react3.default.createElement("span", { style: { color: "#fff", fontSize: "0.9rem", fontWeight: "700" }, className: "price-text" }, "Page ", /* @__PURE__ */ import_react3.default.createElement("strong", { style: { color: "#ffffff" } }, page), " of ", totalPages > 0 ? totalPages : 250), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        disabled: page >= totalPages && totalPages > 0,
        onClick: () => {
          setPage(page + 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        style: {
          background: "#ffffff",
          color: "#000000",
          border: "none",
          padding: "0.6rem 1.2rem",
          borderRadius: "8px",
          fontWeight: "800",
          cursor: "pointer"
        }
      },
      "Next Page \u2192"
    ))));
  }

  // src/components/TradeCenter.jsx
  var import_react4 = __toESM(__require("react"));
  function TradeCenter({ binder, targetTradeCard, onClearTarget, onSubmitTrade, activeTrades, onCancelTrade }) {
    const [selectedBinderCardIds, setSelectedBinderCardIds] = (0, import_react4.useState)([]);
    const toggleBinderCard = (cardId) => {
      if (selectedBinderCardIds.includes(cardId)) {
        setSelectedBinderCardIds(selectedBinderCardIds.filter((id) => id !== cardId));
      } else {
        setSelectedBinderCardIds([...selectedBinderCardIds, cardId]);
      }
    };
    const offeredCards = binder.filter((c) => selectedBinderCardIds.includes(c.id));
    const myOfferedValue = offeredCards.reduce((sum, c) => sum + (c.marketPrice || 0), 0);
    const targetValue = targetTradeCard ? targetTradeCard.marketPrice || 0 : 0;
    const priceDiff = myOfferedValue - targetValue;
    const ratio = targetValue > 0 ? myOfferedValue / targetValue * 100 : 0;
    const getTradeFairness = () => {
      if (!targetTradeCard || offeredCards.length === 0) return { label: "Awaiting Cards", class: "fairness-even" };
      if (ratio >= 90 && ratio <= 110) return { label: "\u26A1 Fair Trade", class: "fairness-even" };
      if (ratio > 110) return { label: "\u{1F525} You Overpay (+$" + priceDiff.toFixed(2) + ")", class: "fairness-overpay" };
      return { label: "\u26A0\uFE0F Underpay (-$" + Math.abs(priceDiff).toFixed(2) + ")", class: "fairness-underpay" };
    };
    const fairness = getTradeFairness();
    const handlePropose = () => {
      if (offeredCards.length === 0 || !targetTradeCard) return;
      onSubmitTrade({
        id: "trade-" + Date.now(),
        offeredCards,
        targetCard: targetTradeCard,
        offeredValue: myOfferedValue,
        targetValue,
        status: "Pending",
        createdAt: (/* @__PURE__ */ new Date()).toLocaleTimeString()
      });
      setSelectedBinderCardIds([]);
      onClearTarget();
    };
    return /* @__PURE__ */ import_react4.default.createElement("main", { className: "container", style: { paddingBottom: "4rem" } }, /* @__PURE__ */ import_react4.default.createElement("div", { style: { margin: "2rem 0 1rem 0" } }, /* @__PURE__ */ import_react4.default.createElement("h2", { style: { fontSize: "2rem", color: "#fff", display: "flex", alignItems: "center", gap: "0.6rem" } }, /* @__PURE__ */ import_react4.default.createElement("i", { "data-lucide": "repeat", style: { color: "var(--accent-yellow)", width: "28px", height: "28px" } }), "P2P Pok\xE9mon Card Trade Hub"), /* @__PURE__ */ import_react4.default.createElement("p", { style: { color: "var(--text-muted)" } }, "Propose fair trades by offering cards from your binder against target market cards with real-time value balancing.")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-hub-layout" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-panel" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-panel-header" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "trade-panel-title" }, /* @__PURE__ */ import_react4.default.createElement("i", { "data-lucide": "book-open", style: { color: "var(--accent-cyan)" } }), "Your Binder Offer ($", myOfferedValue.toFixed(2), ")"), /* @__PURE__ */ import_react4.default.createElement("span", { style: { fontSize: "0.8rem", color: "var(--text-dim)" } }, "Select cards below")), /* @__PURE__ */ import_react4.default.createElement("div", { style: { flex: 1 } }, binder.length === 0 ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-slot-empty" }, /* @__PURE__ */ import_react4.default.createElement("i", { "data-lucide": "inbox", style: { width: "32px", height: "32px" } }), /* @__PURE__ */ import_react4.default.createElement("p", null, "Your binder is empty. Add cards to start trading!")) : /* @__PURE__ */ import_react4.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "0.8rem" } }, binder.map((card) => {
      const isSelected = selectedBinderCardIds.includes(card.id);
      return /* @__PURE__ */ import_react4.default.createElement(
        "div",
        {
          key: card.id,
          onClick: () => toggleBinderCard(card.id),
          style: {
            background: isSelected ? "rgba(255,203,5,0.15)" : "rgba(255,255,255,0.03)",
            border: isSelected ? "2px solid var(--accent-yellow)" : "1px solid rgba(255,255,255,0.08)",
            borderRadius: "10px",
            padding: "0.5rem",
            cursor: "pointer",
            textAlign: "center",
            position: "relative"
          }
        },
        /* @__PURE__ */ import_react4.default.createElement("img", { src: card.images?.large || card.images?.small, alt: card.name, style: { width: "100%", borderRadius: "6px" } }),
        /* @__PURE__ */ import_react4.default.createElement("div", { style: { fontSize: "0.75rem", fontWeight: "700", color: "#fff", marginTop: "0.3rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, card.name),
        /* @__PURE__ */ import_react4.default.createElement("div", { style: { fontSize: "0.7rem", color: "var(--accent-yellow)", fontWeight: "800" } }, "$", (card.marketPrice || 0).toFixed(2))
      );
    })))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-center-gauge" }, /* @__PURE__ */ import_react4.default.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center" } }, /* @__PURE__ */ import_react4.default.createElement("span", { style: { fontSize: "0.78rem", color: "var(--text-dim)", textTransform: "uppercase" } }, "MARKET VALUE BALANCE"), /* @__PURE__ */ import_react4.default.createElement("h3", { style: { fontSize: "1.8rem", color: "#fff", margin: "0.3rem 0" } }, "$", myOfferedValue.toFixed(2), " vs $", targetValue.toFixed(2)), /* @__PURE__ */ import_react4.default.createElement("span", { className: `trade-fairness-badge ${fairness.class}` }, fairness.label)), /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-value-balance" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-balance-bar", style: { width: `${Math.min(100, ratio / 2)}%` } })), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        className: "btn-submit-trade",
        disabled: offeredCards.length === 0 || !targetTradeCard,
        onClick: handlePropose
      },
      /* @__PURE__ */ import_react4.default.createElement("i", { "data-lucide": "send", style: { width: "18px", height: "18px" } }),
      "Submit Trade Proposal"
    )), /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-panel" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-panel-header" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "trade-panel-title" }, /* @__PURE__ */ import_react4.default.createElement("i", { "data-lucide": "target", style: { color: "var(--accent-rose)" } }), "Target Requested Card"), targetTradeCard && /* @__PURE__ */ import_react4.default.createElement("button", { onClick: onClearTarget, style: { background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "0.8rem" } }, "Change")), /* @__PURE__ */ import_react4.default.createElement("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center" } }, !targetTradeCard ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "trade-slot-empty" }, /* @__PURE__ */ import_react4.default.createElement("i", { "data-lucide": "plus-circle", style: { width: "36px", height: "36px" } }), /* @__PURE__ */ import_react4.default.createElement("p", null, 'Click "Trade" on any card in the Marketplace to load target item!')) : /* @__PURE__ */ import_react4.default.createElement("div", { style: { width: "180px", textAlign: "center" } }, /* @__PURE__ */ import_react4.default.createElement("img", { src: targetTradeCard.images?.large || targetTradeCard.images?.small, alt: targetTradeCard.name, style: { width: "100%", borderRadius: "12px", boxShadow: "0 10px 25px rgba(0,0,0,0.6)" } }), /* @__PURE__ */ import_react4.default.createElement("h4", { style: { color: "#fff", marginTop: "0.5rem" } }, targetTradeCard.name), /* @__PURE__ */ import_react4.default.createElement("span", { style: { color: "var(--accent-yellow)", fontWeight: "800", fontSize: "1.1rem" } }, "$", targetValue.toFixed(2)))))), activeTrades.length > 0 && /* @__PURE__ */ import_react4.default.createElement("div", { style: { marginTop: "3rem", background: "rgba(16,20,30,0.8)", border: "1px solid var(--bg-glass-border)", borderRadius: "16px", padding: "1.5rem" } }, /* @__PURE__ */ import_react4.default.createElement("h3", { style: { color: "#fff", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" } }, /* @__PURE__ */ import_react4.default.createElement("i", { "data-lucide": "clock", style: { color: "var(--accent-yellow)" } }), "Active Submitted Trade Proposals (", activeTrades.length, ")"), /* @__PURE__ */ import_react4.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.8rem" } }, activeTrades.map((trade) => /* @__PURE__ */ import_react4.default.createElement("div", { key: trade.id, style: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.03)", padding: "1rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" } }, /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("span", { style: { color: "#fff", fontWeight: "700" } }, "Offering ", trade.offeredCards.length, " cards ($", trade.offeredValue.toFixed(2), ")"), /* @__PURE__ */ import_react4.default.createElement("span", { style: { color: "var(--text-dim)", margin: "0 0.5rem" } }, "\u2794"), /* @__PURE__ */ import_react4.default.createElement("span", { style: { color: "var(--accent-yellow)", fontWeight: "700" } }, trade.targetCard.name, " ($", trade.targetValue.toFixed(2), ")"), /* @__PURE__ */ import_react4.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.2rem" } }, "Submitted at ", trade.createdAt)), /* @__PURE__ */ import_react4.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "0.8rem" } }, /* @__PURE__ */ import_react4.default.createElement("span", { style: { background: "rgba(5,255,161,0.15)", color: "var(--accent-green)", padding: "0.3rem 0.8rem", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "700" } }, trade.status), /* @__PURE__ */ import_react4.default.createElement("button", { onClick: () => onCancelTrade(trade.id), style: { background: "rgba(255,42,109,0.15)", border: "none", color: "var(--accent-rose)", padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem", fontWeight: "700" } }, "Cancel")))))));
  }

  // src/components/MyBinder.jsx
  var import_react5 = __toESM(__require("react"));
  function MyBinder({ binder, onRemoveFromBinder, onToggleTradeStatus }) {
    const totalValue = binder.reduce((sum, card) => sum + (card.marketPrice || 0), 0);
    const secretRaresCount = binder.filter((c) => (c.rarity || "").toLowerCase().includes("secret") || (c.rarity || "").toLowerCase().includes("special")).length;
    return /* @__PURE__ */ import_react5.default.createElement("main", { className: "container", style: { paddingBottom: "4rem" } }, /* @__PURE__ */ import_react5.default.createElement("section", { style: { margin: "2rem 0", background: "linear-gradient(135deg, rgba(25,32,48,0.8) 0%, rgba(13,17,26,0.9) 100%)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px", padding: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" } }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("span", { style: { fontSize: "0.8rem", color: "var(--accent-yellow)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.05em" } }, "PERSONAL PORTFOLIO"), /* @__PURE__ */ import_react5.default.createElement("h2", { style: { fontSize: "2.2rem", color: "#fff", margin: "0.3rem 0" } }, "My Pok\xE9Binder Collection"), /* @__PURE__ */ import_react5.default.createElement("p", { style: { color: "var(--text-muted)" } }, "Manage your personal inventory, toggle items for trade/sale, and track total portfolio value.")), /* @__PURE__ */ import_react5.default.createElement("div", { style: { display: "flex", gap: "1.5rem", background: "rgba(10,13,20,0.8)", padding: "1rem 1.5rem", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.08)" } }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase" } }, "Portfolio Valuation"), /* @__PURE__ */ import_react5.default.createElement("h3", { style: { fontSize: "1.8rem", color: "var(--accent-yellow)", fontFamily: "var(--font-heading)" } }, "$", totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 }))), /* @__PURE__ */ import_react5.default.createElement("div", { style: { borderLeft: "1px solid rgba(255,255,255,0.1)", paddingLeft: "1.5rem" } }, /* @__PURE__ */ import_react5.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase" } }, "Cards Owned"), /* @__PURE__ */ import_react5.default.createElement("h3", { style: { fontSize: "1.8rem", color: "#fff", fontFamily: "var(--font-heading)" } }, binder.length)), /* @__PURE__ */ import_react5.default.createElement("div", { style: { borderLeft: "1px solid rgba(255,255,255,0.1)", paddingLeft: "1.5rem" } }, /* @__PURE__ */ import_react5.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase" } }, "High Tier Rares"), /* @__PURE__ */ import_react5.default.createElement("h3", { style: { fontSize: "1.8rem", color: "var(--accent-green)", fontFamily: "var(--font-heading)" } }, secretRaresCount)))), binder.length === 0 ? /* @__PURE__ */ import_react5.default.createElement("div", { style: { textAlign: "center", padding: "4rem 0", background: "rgba(16,20,30,0.6)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.08)" } }, /* @__PURE__ */ import_react5.default.createElement("i", { "data-lucide": "book-open", style: { width: "48px", height: "48px", color: "var(--text-dim)" } }), /* @__PURE__ */ import_react5.default.createElement("h3", { style: { marginTop: "1rem", color: "#fff" } }, "Your Binder is empty"), /* @__PURE__ */ import_react5.default.createElement("p", { style: { color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "0.5rem" } }, "Buy cards from the Marketplace or add listings to populate your portfolio!")) : /* @__PURE__ */ import_react5.default.createElement("section", { className: "cards-grid" }, binder.map((card) => /* @__PURE__ */ import_react5.default.createElement("div", { key: card.id, className: "poke-card-container" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "poke-card-art-wrap" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "rarity-pill rarity-secret" }, card.rarity), /* @__PURE__ */ import_react5.default.createElement("img", { src: card.images?.large || card.images?.small, alt: card.name, className: "poke-card-art" })), /* @__PURE__ */ import_react5.default.createElement("div", { className: "poke-card-info" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "poke-card-header" }, /* @__PURE__ */ import_react5.default.createElement("h4", { className: "poke-card-name" }, card.name), /* @__PURE__ */ import_react5.default.createElement("div", { className: "poke-card-meta" }, /* @__PURE__ */ import_react5.default.createElement("span", null, "Condition: ", /* @__PURE__ */ import_react5.default.createElement("strong", { style: { color: "#fff" } }, card.condition || "Near Mint")))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "poke-card-pricing" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "price-box" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "price-label" }, "Market Value"), /* @__PURE__ */ import_react5.default.createElement("span", { className: "price-amount" }, "$", (card.marketPrice || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })))), /* @__PURE__ */ import_react5.default.createElement("div", { style: { marginTop: "0.8rem", display: "flex", flexDirection: "column", gap: "0.4rem" } }, /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        onClick: () => onToggleTradeStatus(card.id),
        style: {
          background: card.isForTrade ? "rgba(5,255,161,0.15)" : "rgba(255,255,255,0.05)",
          border: card.isForTrade ? "1px solid var(--accent-green)" : "1px solid rgba(255,255,255,0.1)",
          color: card.isForTrade ? "var(--accent-green)" : "var(--text-muted)",
          padding: "0.4rem",
          borderRadius: "6px",
          fontSize: "0.75rem",
          fontWeight: "700",
          cursor: "pointer"
        }
      },
      card.isForTrade ? "\u2713 Open to Trade" : "+ Mark for Trade"
    ), /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        onClick: () => onRemoveFromBinder(card.id),
        style: {
          background: "rgba(255,42,109,0.1)",
          border: "1px solid rgba(255,42,109,0.2)",
          color: "var(--accent-rose)",
          padding: "0.35rem",
          borderRadius: "6px",
          fontSize: "0.75rem",
          fontWeight: "700",
          cursor: "pointer"
        }
      },
      "Remove from Binder"
    )))))));
  }

  // src/components/CardInspectorModal.jsx
  var import_react6 = __toESM(__require("react"));
  function CardInspectorModal({ card, onClose, onBuy, onTrade }) {
    if (!card) return null;
    const price = card.marketPrice || 25;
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
    return /* @__PURE__ */ import_react6.default.createElement("div", { className: "modal-backdrop", onClick: onClose }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "modal-glass-container", style: { maxWidth: "880px", padding: "0" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "modal-header", style: { padding: "1.4rem 1.8rem" } }, /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "0.8rem" } }, /* @__PURE__ */ import_react6.default.createElement("span", { className: "rarity-badge", style: { position: "static" } }, card.rarity || "Special"), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("h2", { style: { fontSize: "1.4rem", color: "#fff", margin: 0 } }, card.name), /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.85rem", color: "var(--text-muted)" } }, card.set?.name || "Scarlet & Violet", " \u2022 #", card.number || "1"))), /* @__PURE__ */ import_react6.default.createElement("button", { className: "modal-close-btn", onClick: onClose }, /* @__PURE__ */ import_react6.default.createElement("i", { "data-lucide": "x", style: { width: "18px", height: "18px" } }))), /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "320px 1fr", gap: "2rem", padding: "1.8rem" } }, /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" } }, /* @__PURE__ */ import_react6.default.createElement("div", { style: { width: "100%", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border-color)", background: "#000" } }, /* @__PURE__ */ import_react6.default.createElement(
      "img",
      {
        src: card.images?.large || card.images?.small,
        alt: card.name,
        style: { width: "100%", display: "block", height: "auto" }
      }
    )), /* @__PURE__ */ import_react6.default.createElement("div", { style: { textAlign: "center", fontSize: "0.85rem", color: "var(--text-muted)" } }, "Artist: ", /* @__PURE__ */ import_react6.default.createElement("strong", { style: { color: "#fff" } }, card.artist || "Pok\xE9mon TCG Artist"))), /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "1.5rem" } }, /* @__PURE__ */ import_react6.default.createElement("div", { style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "0.8rem",
      background: "#070709",
      padding: "1rem",
      borderRadius: "12px",
      border: "1px solid var(--border-color)"
    } }, /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase", fontWeight: "700" } }, "HP"), /* @__PURE__ */ import_react6.default.createElement("div", { style: { fontSize: "1.1rem", fontWeight: "800", color: "#fff" } }, card.hp ? `${card.hp} HP` : "N/A")), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase", fontWeight: "700" } }, "Type"), /* @__PURE__ */ import_react6.default.createElement("div", { style: { fontSize: "1.1rem", fontWeight: "800", color: "#fff" } }, card.types?.[0] || "Trainer")), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase", fontWeight: "700" } }, "Stage"), /* @__PURE__ */ import_react6.default.createElement("div", { style: { fontSize: "1.1rem", fontWeight: "800", color: "#fff" } }, card.subtypes?.[0] || "Basic")), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase", fontWeight: "700" } }, "Retreat"), /* @__PURE__ */ import_react6.default.createElement("div", { style: { fontSize: "1.1rem", fontWeight: "800", color: "#fff" } }, card.convertedRetreatCost ?? 1))), card.attacks && card.attacks.length > 0 && /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.8rem" } }, /* @__PURE__ */ import_react6.default.createElement("h4", { style: { fontSize: "0.9rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" } }, "Attacks & Abilities"), card.attacks.map((attack, idx) => /* @__PURE__ */ import_react6.default.createElement("div", { key: idx, style: { background: "#070709", padding: "1rem", borderRadius: "10px", border: "1px solid var(--border-color)" } }, /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" } }, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "1rem", fontWeight: "800", color: "#fff" } }, attack.name), /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "1.1rem", fontWeight: "900", color: "#fff" }, className: "price-text" }, attack.damage || "")), attack.text && /* @__PURE__ */ import_react6.default.createElement("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.5" } }, attack.text)))), card.flavorText && /* @__PURE__ */ import_react6.default.createElement("div", { style: { background: "#070709", padding: "1rem", borderRadius: "10px", borderLeft: "3px solid #fff" } }, /* @__PURE__ */ import_react6.default.createElement("p", { style: { fontStyle: "italic", color: "var(--text-muted)", fontSize: "0.85rem", margin: 0 } }, '"', card.flavorText, '"')), /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.6rem" } }, /* @__PURE__ */ import_react6.default.createElement("h4", { style: { fontSize: "0.85rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "0.4rem" } }, /* @__PURE__ */ import_react6.default.createElement("i", { "data-lucide": "trending-up", style: { width: "15px", height: "15px", color: "#10b981" } }), "Real-Time TCGPlayer Market Prices"), /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.8rem" } }, /* @__PURE__ */ import_react6.default.createElement("div", { style: { background: "#070709", padding: "0.8rem", borderRadius: "10px", border: "1px solid var(--border-color)", textAlign: "center" } }, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", display: "block" } }, "Low"), /* @__PURE__ */ import_react6.default.createElement("strong", { className: "price-text", style: { fontSize: "1.1rem", color: "#fff" } }, "$", lowPrice.toFixed(2))), /* @__PURE__ */ import_react6.default.createElement("div", { style: { background: "#070709", padding: "0.8rem", borderRadius: "10px", border: "1px solid var(--border-color)", textAlign: "center" } }, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", display: "block" } }, "Mid"), /* @__PURE__ */ import_react6.default.createElement("strong", { className: "price-text", style: { fontSize: "1.1rem", color: "#fff" } }, "$", midPrice.toFixed(2))), /* @__PURE__ */ import_react6.default.createElement("div", { style: { background: "#070709", padding: "0.8rem", borderRadius: "10px", border: "1px solid var(--border-color)", textAlign: "center" } }, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-dim)", display: "block" } }, "High"), /* @__PURE__ */ import_react6.default.createElement("strong", { className: "price-text", style: { fontSize: "1.1rem", color: "#fff" } }, "$", highPrice.toFixed(2))), /* @__PURE__ */ import_react6.default.createElement("div", { style: { background: "rgba(255,255,255,0.08)", padding: "0.8rem", borderRadius: "10px", border: "1px solid #fff", textAlign: "center" } }, /* @__PURE__ */ import_react6.default.createElement("span", { style: { fontSize: "0.75rem", color: "#fff", fontWeight: "800", display: "block" } }, "Market"), /* @__PURE__ */ import_react6.default.createElement("strong", { className: "price-text", style: { fontSize: "1.15rem", color: "#fff" } }, "$", marketPrice.toFixed(2))))), /* @__PURE__ */ import_react6.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "0.5rem" } }, /* @__PURE__ */ import_react6.default.createElement(
      "button",
      {
        className: "btn-card-action",
        style: { padding: "0.85rem", fontSize: "0.95rem", borderRadius: "10px" },
        onClick: () => {
          onTrade(card);
          onClose();
        }
      },
      /* @__PURE__ */ import_react6.default.createElement("i", { "data-lucide": "repeat", style: { width: "18px", height: "18px" } }),
      "Propose Trade"
    ), /* @__PURE__ */ import_react6.default.createElement(
      "button",
      {
        className: "btn-card-action btn-card-buy",
        style: { padding: "0.85rem", fontSize: "0.95rem", borderRadius: "10px" },
        onClick: () => {
          onBuy(card);
          onClose();
        }
      },
      /* @__PURE__ */ import_react6.default.createElement("i", { "data-lucide": "shopping-cart", style: { width: "18px", height: "18px" } }),
      "Buy Card ($",
      marketPrice.toFixed(2),
      ")"
    ))))));
  }

  // src/components/SellStudioModal.jsx
  var import_react7 = __toESM(__require("react"));
  function SellStudioModal({ isOpen, onClose, onListCard }) {
    if (!isOpen) return null;
    const [cardName, setCardName] = (0, import_react7.useState)("");
    const [rarity, setRarity] = (0, import_react7.useState)("Secret Rare");
    const [price, setPrice] = (0, import_react7.useState)("125.00");
    const [condition, setCondition] = (0, import_react7.useState)("PSA 10 Gem Mint");
    const [isForTrade, setIsForTrade] = (0, import_react7.useState)(true);
    const handlePublish = (e) => {
      e.preventDefault();
      if (!cardName.trim()) return;
      const newCard = {
        id: "custom-" + Date.now(),
        name: cardName,
        rarity,
        marketPrice: parseFloat(price) || 50,
        condition,
        types: ["Fire"],
        set: { name: "Seller Listing", series: "Scarlet & Violet" },
        images: {
          small: "https://images.pokemontcg.io/sv3pt5/183.png",
          large: "https://images.pokemontcg.io/sv3pt5/183_hires.png"
        },
        isForTrade,
        isForSale: true,
        trend: "+0.0%",
        isTrendingUp: true
      };
      onListCard(newCard);
      onClose();
    };
    return /* @__PURE__ */ import_react7.default.createElement("div", { className: "modal-backdrop", onClick: onClose }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "modal-glass-container", style: { maxWidth: "540px" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "modal-header" }, /* @__PURE__ */ import_react7.default.createElement("h3", { style: { color: "#fff", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" } }, /* @__PURE__ */ import_react7.default.createElement("i", { "data-lucide": "plus-circle", style: { color: "var(--accent-yellow)" } }), "Sell & List Pok\xE9mon Card"), /* @__PURE__ */ import_react7.default.createElement("button", { className: "modal-close-btn", onClick: onClose }, /* @__PURE__ */ import_react7.default.createElement("i", { "data-lucide": "x", style: { width: "18px", height: "18px" } }))), /* @__PURE__ */ import_react7.default.createElement("form", { onSubmit: handlePublish, style: { padding: "1.8rem" } }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react7.default.createElement("label", { className: "form-label" }, "Pok\xE9mon Card Name"), /* @__PURE__ */ import_react7.default.createElement(
      "input",
      {
        type: "text",
        className: "form-input",
        placeholder: "e.g. Charizard ex, Umbreon VMAX, Pikachu IR",
        value: cardName,
        onChange: (e) => setCardName(e.target.value),
        required: true
      }
    )), /* @__PURE__ */ import_react7.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" } }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react7.default.createElement("label", { className: "form-label" }, "Rarity Tier"), /* @__PURE__ */ import_react7.default.createElement("select", { className: "select-control", style: { width: "100%", padding: "0.7rem" }, value: rarity, onChange: (e) => setRarity(e.target.value) }, /* @__PURE__ */ import_react7.default.createElement("option", { value: "Secret Rare" }, "Secret Rare"), /* @__PURE__ */ import_react7.default.createElement("option", { value: "Special Illustration Rare" }, "Special Illustration Rare"), /* @__PURE__ */ import_react7.default.createElement("option", { value: "Illustration Rare" }, "Illustration Rare"), /* @__PURE__ */ import_react7.default.createElement("option", { value: "Ultra Rare" }, "Ultra Rare"), /* @__PURE__ */ import_react7.default.createElement("option", { value: "Holo Rare" }, "Holo Rare"))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react7.default.createElement("label", { className: "form-label" }, "Listing Price ($)"), /* @__PURE__ */ import_react7.default.createElement(
      "input",
      {
        type: "number",
        step: "0.01",
        className: "form-input",
        value: price,
        onChange: (e) => setPrice(e.target.value),
        required: true
      }
    ))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react7.default.createElement("label", { className: "form-label" }, "Card Condition"), /* @__PURE__ */ import_react7.default.createElement("div", { className: "condition-picker" }, ["PSA 10 Gem Mint", "PSA 9 Mint", "Near Mint"].map((cond) => /* @__PURE__ */ import_react7.default.createElement(
      "div",
      {
        key: cond,
        className: `condition-chip ${condition === cond ? "active" : ""}`,
        onClick: () => setCondition(cond)
      },
      cond
    )))), /* @__PURE__ */ import_react7.default.createElement("div", { style: { margin: "1.2rem 0", display: "flex", alignItems: "center", gap: "0.6rem" } }, /* @__PURE__ */ import_react7.default.createElement(
      "input",
      {
        type: "checkbox",
        id: "tradeToggle",
        checked: isForTrade,
        onChange: (e) => setIsForTrade(e.target.checked),
        style: { width: "18px", height: "18px", accentColor: "var(--accent-yellow)", cursor: "pointer" }
      }
    ), /* @__PURE__ */ import_react7.default.createElement("label", { htmlFor: "tradeToggle", style: { color: "#fff", fontSize: "0.9rem", cursor: "pointer" } }, "Open to Trade Proposals (Allow users to offer cards)")), /* @__PURE__ */ import_react7.default.createElement(
      "button",
      {
        type: "submit",
        className: "btn-submit-trade",
        style: { marginTop: "1.5rem" }
      },
      "Publish Card Listing"
    ))));
  }

  // src/components/CartModal.jsx
  var import_react8 = __toESM(__require("react"));
  function CartModal({ isOpen, onClose, cartItems, onRemoveFromCart, walletBalance, onCheckout }) {
    if (!isOpen) return null;
    const subtotal = cartItems.reduce((sum, item) => sum + (item.marketPrice || 0), 0);
    const isBalanceEnough = walletBalance >= subtotal;
    return /* @__PURE__ */ import_react8.default.createElement("div", { className: "modal-backdrop", onClick: onClose }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "modal-glass-container", style: { maxWidth: "500px" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "modal-header" }, /* @__PURE__ */ import_react8.default.createElement("h3", { style: { color: "#fff", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" } }, /* @__PURE__ */ import_react8.default.createElement("i", { "data-lucide": "shopping-bag", style: { color: "var(--accent-yellow)" } }), "Shopping Cart (", cartItems.length, ")"), /* @__PURE__ */ import_react8.default.createElement("button", { className: "modal-close-btn", onClick: onClose }, /* @__PURE__ */ import_react8.default.createElement("i", { "data-lucide": "x", style: { width: "18px", height: "18px" } }))), /* @__PURE__ */ import_react8.default.createElement("div", { style: { padding: "1.5rem" } }, cartItems.length === 0 ? /* @__PURE__ */ import_react8.default.createElement("div", { style: { textAlign: "center", padding: "2.5rem 0", color: "var(--text-muted)" } }, /* @__PURE__ */ import_react8.default.createElement("i", { "data-lucide": "shopping-cart", style: { width: "40px", height: "40px", color: "var(--text-dim)" } }), /* @__PURE__ */ import_react8.default.createElement("p", { style: { marginTop: "0.8rem" } }, "Your shopping cart is empty.")) : /* @__PURE__ */ import_react8.default.createElement("div", null, /* @__PURE__ */ import_react8.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "0.8rem", maxHeight: "320px", overflowY: "auto", paddingRight: "0.5rem" } }, cartItems.map((item) => /* @__PURE__ */ import_react8.default.createElement("div", { key: item.id, style: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.03)", padding: "0.8rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" } }, /* @__PURE__ */ import_react8.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "0.8rem" } }, /* @__PURE__ */ import_react8.default.createElement("img", { src: item.images?.small || item.images?.large, alt: item.name, style: { width: "48px", height: "65px", borderRadius: "6px", objectFit: "cover" } }), /* @__PURE__ */ import_react8.default.createElement("div", null, /* @__PURE__ */ import_react8.default.createElement("h4", { style: { color: "#fff", fontSize: "0.9rem" } }, item.name), /* @__PURE__ */ import_react8.default.createElement("span", { style: { fontSize: "0.75rem", color: "var(--text-muted)" } }, item.set?.name || "Scarlet & Violet"), /* @__PURE__ */ import_react8.default.createElement("div", { style: { color: "var(--accent-yellow)", fontWeight: "800", fontSize: "0.9rem", marginTop: "0.2rem" } }, "$", (item.marketPrice || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })))), /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        onClick: () => onRemoveFromCart(item.id),
        style: { background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", padding: "0.4rem" }
      },
      /* @__PURE__ */ import_react8.default.createElement("i", { "data-lucide": "trash-2", style: { width: "16px", height: "16px" } })
    )))), /* @__PURE__ */ import_react8.default.createElement("div", { style: { marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.08)" } }, /* @__PURE__ */ import_react8.default.createElement("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", color: "var(--text-muted)", fontSize: "0.9rem" } }, /* @__PURE__ */ import_react8.default.createElement("span", null, "Subtotal"), /* @__PURE__ */ import_react8.default.createElement("span", { style: { color: "#fff", fontWeight: "700" } }, "$", subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 }))), /* @__PURE__ */ import_react8.default.createElement("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: "1.2rem", color: "var(--text-muted)", fontSize: "0.9rem" } }, /* @__PURE__ */ import_react8.default.createElement("span", null, "Virtual Wallet Balance"), /* @__PURE__ */ import_react8.default.createElement("span", { style: { color: isBalanceEnough ? "var(--accent-green)" : "var(--accent-rose)", fontWeight: "700" } }, "$", walletBalance.toLocaleString("en-US", { minimumFractionDigits: 2 }))), !isBalanceEnough && /* @__PURE__ */ import_react8.default.createElement("div", { style: { background: "rgba(255,42,109,0.15)", border: "1px solid var(--accent-rose)", color: "var(--accent-rose)", padding: "0.6rem", borderRadius: "8px", fontSize: "0.8rem", textAlign: "center", marginBottom: "1rem" } }, "Insufficient wallet balance for this purchase."), /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        className: "btn-submit-trade",
        disabled: !isBalanceEnough || cartItems.length === 0,
        onClick: () => {
          onCheckout(subtotal);
          onClose();
        }
      },
      /* @__PURE__ */ import_react8.default.createElement("i", { "data-lucide": "check-circle", style: { width: "18px", height: "18px" } }),
      "Checkout & Purchase Cards"
    ))))));
  }

  // src/App.jsx
  function App() {
    const [activeTab, setActiveTab] = (0, import_react9.useState)("marketplace");
    const [searchQuery, setSearchQuery] = (0, import_react9.useState)("");
    const [selectedCategory, setSelectedCategory] = (0, import_react9.useState)("All");
    const [selectedType, setSelectedType] = (0, import_react9.useState)("All");
    const [selectedSet, setSelectedSet] = (0, import_react9.useState)("All");
    const [sortBy, setSortBy] = (0, import_react9.useState)("price-desc");
    const [page, setPage] = (0, import_react9.useState)(1);
    const [totalCount, setTotalCount] = (0, import_react9.useState)(15e3);
    const [cards, setCards] = (0, import_react9.useState)([]);
    const [isLoading, setIsLoading] = (0, import_react9.useState)(true);
    const [binder, setBinder] = (0, import_react9.useState)(INITIAL_USER_BINDER);
    const [walletBalance, setWalletBalance] = (0, import_react9.useState)(500);
    const [cartItems, setCartItems] = (0, import_react9.useState)([]);
    const [activeTrades, setActiveTrades] = (0, import_react9.useState)([]);
    const [targetTradeCard, setTargetTradeCard] = (0, import_react9.useState)(null);
    const [inspectedCard, setInspectedCard] = (0, import_react9.useState)(null);
    const [isSellModalOpen, setIsSellModalOpen] = (0, import_react9.useState)(false);
    const [isCartModalOpen, setIsCartModalOpen] = (0, import_react9.useState)(false);
    const [toasts, setToasts] = (0, import_react9.useState)([]);
    const [ripples, setRipples] = (0, import_react9.useState)([]);
    const addToast = (message, type = "success") => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4e3);
    };
    (0, import_react9.useEffect)(() => {
      const handleGlobalClick = (e) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rippleId = Date.now() + Math.random();
        const x = e.clientX;
        const y = e.clientY;
        setRipples((prev) => [...prev, { id: rippleId, x, y }]);
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== rippleId));
        }, 500);
      };
      window.addEventListener("click", handleGlobalClick);
      return () => window.removeEventListener("click", handleGlobalClick);
    }, []);
    (0, import_react9.useEffect)(() => {
      let isMounted = true;
      setIsLoading(true);
      const timer = setTimeout(() => {
        fetchLivePokemonCards(searchQuery, selectedCategory, selectedType, page, selectedSet).then((result) => {
          if (!isMounted) return;
          let fetchedCards = result.cards || [];
          let sorted = [...fetchedCards];
          if (sortBy === "price-desc") sorted.sort((a, b) => (b.marketPrice || 0) - (a.marketPrice || 0));
          else if (sortBy === "price-asc") sorted.sort((a, b) => (a.marketPrice || 0) - (b.marketPrice || 0));
          else if (sortBy === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
          setCards(sorted);
          setTotalCount(result.totalCount || 15e3);
          setIsLoading(false);
          if (window.lucide) window.lucide.createIcons();
        }).catch((err) => {
          console.error(err);
          if (isMounted) setIsLoading(false);
        });
      }, 300);
      return () => {
        isMounted = false;
        clearTimeout(timer);
      };
    }, [searchQuery, selectedCategory, selectedType, selectedSet, page, sortBy]);
    (0, import_react9.useEffect)(() => {
      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
    const handleInspect = (card) => {
      setInspectedCard(card);
    };
    const handleBuy = (card) => {
      if (cartItems.some((c) => c.id === card.id)) {
        addToast(`"${card.name}" is already in your cart!`, "info");
      } else {
        setCartItems([...cartItems, card]);
        addToast(`Added "${card.name}" to cart!`);
      }
    };
    const handleTradeTrigger = (card) => {
      setTargetTradeCard(card);
      setActiveTab("trade");
      addToast(`Selected "${card.name}" for trade target in Trade Hub!`);
    };
    const handleListCard = (newCard) => {
      setCards([newCard, ...cards]);
      setBinder([{
        id: newCard.id + "-user",
        cardId: newCard.id,
        name: newCard.name,
        rarity: newCard.rarity,
        marketPrice: newCard.marketPrice,
        images: newCard.images,
        condition: newCard.condition,
        isForTrade: newCard.isForTrade,
        isForSale: true
      }, ...binder]);
      addToast(`Listed "${newCard.name}" for $${newCard.marketPrice.toFixed(2)} on Pok\xE9Vault!`);
    };
    const handleCheckout = (amount) => {
      if (walletBalance >= amount) {
        setWalletBalance((prev) => prev - amount);
        const newBinderItems = cartItems.map((item) => ({
          id: item.id + "-bought-" + Date.now(),
          cardId: item.id,
          name: item.name,
          rarity: item.rarity,
          marketPrice: item.marketPrice,
          images: item.images,
          condition: "Near Mint",
          isForTrade: true,
          isForSale: false
        }));
        setBinder([...binder, ...newBinderItems]);
        setCartItems([]);
        addToast(`Success! Purchased ${cartItems.length} cards for $${amount.toFixed(2)}.`);
      }
    };
    const handleSubmitTrade = (tradeObj) => {
      setActiveTrades([tradeObj, ...activeTrades]);
      addToast(`Trade proposal submitted for ${tradeObj.targetCard.name}!`);
    };
    const handleCancelTrade = (tradeId) => {
      setActiveTrades(activeTrades.filter((t) => t.id !== tradeId));
      addToast(`Trade proposal cancelled.`);
    };
    const handleRemoveFromBinder = (binderId) => {
      setBinder(binder.filter((c) => c.id !== binderId));
      addToast(`Removed item from your binder.`);
    };
    const handleToggleTradeStatus = (binderId) => {
      setBinder(binder.map((c) => c.id === binderId ? { ...c, isForTrade: !c.isForTrade } : c));
    };
    return /* @__PURE__ */ import_react9.default.createElement("div", null, ripples.map((r) => /* @__PURE__ */ import_react9.default.createElement(
      "div",
      {
        key: r.id,
        className: "click-ripple",
        style: {
          left: `${r.x - 20}px`,
          top: `${r.y - 20}px`,
          width: "40px",
          height: "40px"
        }
      }
    )), /* @__PURE__ */ import_react9.default.createElement(
      Navbar,
      {
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery: (q) => {
          setSearchQuery(q);
          setPage(1);
        },
        cartCount: cartItems.length,
        walletBalance,
        openSellModal: () => setIsSellModalOpen(true),
        openCart: () => setIsCartModalOpen(true)
      }
    ), activeTab === "marketplace" && /* @__PURE__ */ import_react9.default.createElement(
      Marketplace,
      {
        cards,
        totalCount,
        page,
        setPage,
        isLoading,
        onInspect: handleInspect,
        onBuy: handleBuy,
        onTrade: handleTradeTrigger,
        selectedCategory,
        setSelectedCategory,
        selectedType,
        setSelectedType,
        selectedSet,
        setSelectedSet,
        sortBy,
        setSortBy
      }
    ), activeTab === "trade" && /* @__PURE__ */ import_react9.default.createElement(
      TradeCenter,
      {
        binder,
        targetTradeCard,
        onClearTarget: () => setTargetTradeCard(null),
        onSubmitTrade: handleSubmitTrade,
        activeTrades,
        onCancelTrade: handleCancelTrade
      }
    ), activeTab === "binder" && /* @__PURE__ */ import_react9.default.createElement(
      MyBinder,
      {
        binder,
        onRemoveFromBinder: handleRemoveFromBinder,
        onToggleTradeStatus: handleToggleTradeStatus
      }
    ), /* @__PURE__ */ import_react9.default.createElement(
      CardInspectorModal,
      {
        card: inspectedCard,
        onClose: () => setInspectedCard(null),
        onBuy: handleBuy,
        onTrade: handleTradeTrigger
      }
    ), /* @__PURE__ */ import_react9.default.createElement(
      SellStudioModal,
      {
        isOpen: isSellModalOpen,
        onClose: () => setIsSellModalOpen(false),
        onListCard: handleListCard
      }
    ), /* @__PURE__ */ import_react9.default.createElement(
      CartModal,
      {
        isOpen: isCartModalOpen,
        onClose: () => setIsCartModalOpen(false),
        cartItems,
        onRemoveFromCart: (id) => setCartItems(cartItems.filter((c) => c.id !== id)),
        walletBalance,
        onCheckout: handleCheckout
      }
    ), /* @__PURE__ */ import_react9.default.createElement("div", { className: "toast-container" }, toasts.map((toast) => /* @__PURE__ */ import_react9.default.createElement("div", { key: toast.id, className: "toast-item" }, /* @__PURE__ */ import_react9.default.createElement("i", { "data-lucide": "check-circle-2", style: { color: "var(--accent-yellow)", width: "18px", height: "18px" } }), /* @__PURE__ */ import_react9.default.createElement("span", null, toast.message)))));
  }

  // src/main.jsx
  var rootElement = document.getElementById("root");
  if (rootElement) {
    const root = import_client.default.createRoot(rootElement);
    root.render(/* @__PURE__ */ import_react10.default.createElement(App, null));
  }
})();

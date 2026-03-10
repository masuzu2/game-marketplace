/**
 * Database seed script - creates realistic sample data
 * Run: bun seed.js
 */
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Listing from "./models/Listing.js";
import Review from "./models/Review.js";
import Transaction from "./models/Transaction.js";
import { getImagesForGame } from "./imageData.js";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/game-marketplace";

const seedData = async () => {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Listing.deleteMany({}),
    Review.deleteMany({}),
    Transaction.deleteMany({}),
  ]);

  // ============ USERS ============

  const admin = await User.create({
    username: "admin",
    email: "admin@gamevault.com",
    password: "admin123",
    role: "admin",
    isVerified: true,
    rating: 5,
    totalReviews: 10,
    totalSales: 200,
    bio: "GameVault Official Admin",
  });

  const sellers = await User.create([
    {
      username: "ShadowTrader",
      email: "shadow@test.com",
      password: "password123",
      isVerified: true,
      rating: 4.9,
      totalReviews: 234,
      totalSales: 580,
      bio: "Top-rated seller since 2021. Specializing in FPS & MOBA accounts. 100% legit, fast delivery. Over 500+ happy customers!",
    },
    {
      username: "NexusGaming",
      email: "nexus@test.com",
      password: "password123",
      isVerified: true,
      rating: 4.7,
      totalReviews: 156,
      totalSales: 320,
      bio: "Professional account trader. All accounts are hand-leveled, no bots. Warranty included on all purchases.",
    },
    {
      username: "PhoenixSells",
      email: "phoenix@test.com",
      password: "password123",
      isVerified: true,
      rating: 4.8,
      totalReviews: 89,
      totalSales: 210,
      bio: "Trusted seller with years of experience. Specializing in Genshin Impact & mobile games. Fast response time!",
    },
    {
      username: "VortexAccounts",
      email: "vortex@test.com",
      password: "password123",
      isVerified: true,
      rating: 4.6,
      totalReviews: 67,
      totalSales: 145,
      bio: "Bulk account supplier. Competitive prices, verified accounts. Discord support available.",
    },
    {
      username: "ArcticFox",
      email: "arctic@test.com",
      password: "password123",
      rating: 4.3,
      totalReviews: 28,
      totalSales: 55,
      bio: "Casual seller. Selling personal accounts I no longer use. All accounts are original owner.",
    },
    {
      username: "CyberElite",
      email: "cyber@test.com",
      password: "password123",
      isVerified: true,
      rating: 4.5,
      totalReviews: 112,
      totalSales: 275,
      bio: "Premium accounts at fair prices. Specializing in Battle Royale & MMO games.",
    },
    {
      username: "LunarShop",
      email: "lunar@test.com",
      password: "password123",
      rating: 4.4,
      totalReviews: 45,
      totalSales: 98,
      bio: "Korean & Japanese server specialist. Rare accounts from Asian servers.",
    },
  ]);

  const buyers = await User.create([
    { username: "GamerJohn", email: "john@test.com", password: "password123" },
    { username: "ProPlayer_X", email: "prox@test.com", password: "password123" },
    { username: "SkillMaster", email: "skill@test.com", password: "password123" },
  ]);

  // ============ LISTINGS ============

  // Helper to auto-add images
  const withImages = (listing) => ({
    ...listing,
    images: getImagesForGame(listing.game),
  });

  const rawListings = [
    // ===== VALORANT =====
    {
      game: "Valorant",
      title: "Radiant Valorant Account - 80+ Premium Skins Collection",
      rank: "Radiant",
      level: 350,
      price: 399.99,
      description: "Top 500 Radiant Valorant account with an incredible skin collection worth over $1,500.\n\nHighlights:\n- Current Radiant rank with stable MMR\n- 80+ premium skins including full collections\n- All agents unlocked with contracts completed\n- Multiple gun buddies and player cards\n- Clean account history - zero bans, zero restrictions\n- Original email included\n\nPerfect for competitive players who want a stacked account. All rare battle pass skins from Episode 1 Act 1 included.",
      skins: ["Reaver Vandal", "Champions 2022 Phantom", "Elderflame Operator", "Glitchpop Phantom", "RGX 11z Pro Vandal", "Ion Sheriff", "Prime Karambit", "Sentinels of Light Vandal", "Spectrum Phantom", "BlastX Phantom"],
      sellerId: sellers[0]._id,
      status: "approved",
      featured: true,
      views: 4580,
      favorites: 187,
    },
    {
      game: "Valorant",
      title: "Immortal 3 Account - Champions Bundle + Rare Skins",
      rank: "Immortal 3",
      level: 220,
      price: 249.99,
      description: "High Immortal 3 Valorant account with Champions 2021 & 2022 bundles.\n\n- Consistent Immortal 3 performance\n- Champions Vandal (2021 + 2022)\n- 50+ premium skins\n- All agents unlocked\n- Multiple rare player cards and titles\n- Account in good standing",
      skins: ["Champions 2021 Vandal", "Champions 2022 Phantom", "Reaver Vandal", "Prime Classic", "Oni Phantom", "Glitchpop Odin", "Ruination Phantom"],
      sellerId: sellers[0]._id,
      status: "approved",
      featured: true,
      views: 2890,
      favorites: 95,
    },
    {
      game: "Valorant",
      title: "Diamond 3 Smurf Account - Fresh MMR, 20+ Skins",
      rank: "Diamond 3",
      level: 85,
      price: 59.99,
      description: "Clean Diamond 3 smurf account with good MMR. Perfect for alt account or fresh start.\n\n- Stable Diamond 3 rank\n- 20+ skins including Prime & Reaver\n- All popular agents unlocked\n- No previous bans\n- Instant delivery",
      skins: ["Prime Vandal", "Reaver Sheriff", "Oni Phantom", "Spectrum Classic"],
      sellerId: sellers[3]._id,
      status: "approved",
      views: 1240,
      favorites: 38,
    },
    {
      game: "Valorant",
      title: "Platinum Account - Budget Smurf with Skins",
      rank: "Platinum 2",
      level: 60,
      price: 29.99,
      description: "Affordable Platinum 2 account. Great for players looking for a ranked-ready alt account.\n\n- Platinum 2 current rank\n- 10+ skins\n- Key agents unlocked (Jett, Reyna, Chamber, Omen)\n- Clean account",
      skins: ["Prime Vandal", "Oni Phantom"],
      sellerId: sellers[4]._id,
      status: "approved",
      views: 890,
      favorites: 22,
    },
    {
      game: "Valorant",
      title: "Unranked Fresh Level 20 - Competitive Ready",
      rank: "Unranked",
      level: 20,
      price: 9.99,
      description: "Fresh unranked Valorant account ready for competitive play. Level 20 completed. No ranked games played yet - place wherever your skill takes you.",
      skins: [],
      sellerId: sellers[3]._id,
      status: "approved",
      views: 2100,
      favorites: 65,
    },

    // ===== LEAGUE OF LEGENDS =====
    {
      game: "League of Legends",
      title: "Challenger NA Account - 1200+ Skins, All Champions",
      rank: "Challenger",
      level: 580,
      price: 899.99,
      description: "Elite Challenger League of Legends account on NA server.\n\nThis is a collector's dream:\n- Challenger rank (Peak #150)\n- ALL 165+ champions unlocked\n- 1,200+ skins including:\n  - PAX Twisted Fate\n  - Championship Riven (2012)\n  - Black Alistar\n  - Multiple Prestige skins\n  - All Ultimate skins\n- 50+ ward skins\n- Honor Level 5\n- Clean account, never banned\n- Original email access included",
      skins: ["PAX Twisted Fate", "Championship Riven 2012", "Black Alistar", "Prestige KDA Akali", "Prestige True Damage Senna", "DJ Sona", "Elementalist Lux", "Spirit Guard Udyr", "Gun Goddess Miss Fortune"],
      sellerId: sellers[1]._id,
      status: "approved",
      featured: true,
      views: 6200,
      favorites: 312,
    },
    {
      game: "League of Legends",
      title: "Grandmaster EUW - 400+ Skins, Full Rune Pages",
      rank: "Grandmaster",
      level: 420,
      price: 549.99,
      description: "Grandmaster EUW account with extensive collection.\n\n- Grandmaster LP: 450+\n- 400+ skins\n- All champions owned\n- 20 rune pages\n- Multiple legacy and limited skins\n- Honor Level 4\n- Ranked rewards from Season 3 onwards",
      skins: ["Victorious Janna", "Victorious Elise", "Victorious Morgana", "Prestige Kai'Sa", "KDA ALL OUT Akali", "Spirit Blossom Ahri", "Storm Dragon Lee Sin"],
      sellerId: sellers[1]._id,
      status: "approved",
      featured: true,
      views: 3400,
      favorites: 145,
    },
    {
      game: "League of Legends",
      title: "Diamond 1 Account - 150 Champs, 200+ Skins",
      rank: "Diamond 1",
      level: 280,
      price: 179.99,
      description: "Solid Diamond 1 account with great collection. Perfect for competitive climbing.\n\n- Diamond 1 72LP\n- 150+ champions\n- 200+ skins\n- Season 10-13 ranked rewards\n- Honor Level 3",
      skins: ["Project Vayne", "Dark Cosmic Jhin", "High Noon Lucian", "Star Guardian Jinx", "Pool Party Fiora"],
      sellerId: sellers[5]._id,
      status: "approved",
      views: 1560,
      favorites: 67,
    },
    {
      game: "League of Legends",
      title: "Fresh Level 30 NA - Ranked Ready, 40K BE",
      rank: "Unranked",
      level: 30,
      price: 12.99,
      description: "Brand new Level 30 account on NA server. Ready for ranked placement.\n\n- Level 30\n- 40,000+ Blue Essence\n- 20+ champions\n- No ranked history\n- Clean account\n- Instant delivery",
      skins: [],
      sellerId: sellers[3]._id,
      status: "approved",
      views: 4500,
      favorites: 120,
    },
    {
      game: "League of Legends",
      title: "Gold 1 EUW Smurf - 80 Champs, 50 Skins",
      rank: "Gold 1",
      level: 120,
      price: 34.99,
      description: "Gold 1 EUW smurf account. Good for casual play or gifting.\n\n- Gold 1 current rank\n- 80 champions owned\n- 50+ skins\n- Honor Level 2\n- Never banned",
      skins: ["Arcade Ezreal", "Battle Academia Lux", "Mecha Kingdoms Jax"],
      sellerId: sellers[4]._id,
      status: "approved",
      views: 780,
      favorites: 25,
    },

    // ===== CS2 =====
    {
      game: "CS2",
      title: "Global Elite CS2 - $5,000+ Inventory, Rare Knives",
      rank: "Global Elite",
      level: 40,
      price: 1299.99,
      description: "Premium Global Elite CS2 account with a jaw-dropping inventory.\n\nInventory Highlights:\n- Karambit | Fade (Factory New) - 98% fade\n- AWP | Dragon Lore (Field-Tested)\n- AK-47 | Fire Serpent (Minimal Wear)\n- M4A4 | Howl (Field-Tested)\n- Butterfly Knife | Marble Fade\n- Sport Gloves | Pandora's Box\n\nAccount Features:\n- Global Elite rank\n- 2000+ hours played\n- 15 Year Veteran Coin\n- Multiple Service Medals\n- Prime Status\n- No VAC bans",
      skins: ["Karambit Fade FN", "AWP Dragon Lore FT", "AK-47 Fire Serpent MW", "M4A4 Howl FT", "Butterfly Marble Fade", "Sport Gloves Pandora's Box", "Glock-18 Fade FN"],
      sellerId: sellers[0]._id,
      status: "approved",
      featured: true,
      views: 8900,
      favorites: 456,
    },
    {
      game: "CS2",
      title: "Faceit Level 10 - 2500 ELO, Prime Account",
      rank: "Faceit Level 10",
      level: 35,
      price: 199.99,
      description: "Faceit Level 10 account with 2500+ ELO.\n\n- Faceit Level 10 (2500 ELO)\n- Global Elite MM rank\n- Prime Status\n- 3000+ hours\n- Clean Faceit history\n- $200+ inventory included",
      skins: ["AK-47 Neon Rider MW", "AWP Asiimov FT", "M4A1-S Printstream FN", "USP-S Kill Confirmed MW"],
      sellerId: sellers[5]._id,
      status: "approved",
      views: 3200,
      favorites: 134,
    },
    {
      game: "CS2",
      title: "Supreme CS2 Account - Clean History, Prime",
      rank: "Supreme",
      level: 28,
      price: 89.99,
      description: "Supreme Master First Class CS2 account.\n\n- Supreme rank\n- Prime Status\n- 1500+ hours\n- Clean VAC history\n- $100+ skins included\n- Service Medal 2023",
      skins: ["AK-47 Redline FT", "AWP Hyper Beast MW", "M4A4 Desolate Space FN"],
      sellerId: sellers[3]._id,
      status: "approved",
      views: 1450,
      favorites: 48,
    },

    // ===== FORTNITE =====
    {
      game: "Fortnite",
      title: "OG Season 1 Fortnite - Renegade Raider + Black Knight",
      rank: "Champion",
      level: 1500,
      price: 599.99,
      description: "Ultra rare OG Fortnite account from Chapter 1 Season 1!\n\nRare Skins Included:\n- Renegade Raider\n- Aerial Assault Trooper\n- Black Knight\n- Skull Trooper (Purple Glow)\n- Ghoul Trooper (Pink Style)\n- The Reaper (OG John Wick)\n- Galaxy Skin\n- IKONIK\n- Wonder\n\nAccount Details:\n- 300+ skins total\n- All Season 1-24 Battle Passes completed\n- 150+ emotes including Floss, Take The L\n- 50+ pickaxes and gliders\n- STW included\n- Account Level 1500+",
      skins: ["Renegade Raider", "Black Knight", "Skull Trooper", "Ghoul Trooper", "Galaxy", "IKONIK", "Aerial Assault Trooper", "The Reaper", "Wonder", "Merry Marauder"],
      sellerId: sellers[1]._id,
      status: "approved",
      featured: true,
      views: 12500,
      favorites: 890,
    },
    {
      game: "Fortnite",
      title: "Stacked Fortnite - 200+ Skins, Season 3 OG",
      rank: "Champion",
      level: 980,
      price: 249.99,
      description: "Heavily stacked Fortnite account from Season 3.\n\n- 200+ skins including Dark Voyager, Elite Agent, The Reaper\n- All Battle Passes Season 3-24 completed\n- 100+ emotes\n- Multiple exclusive skins\n- Save the World included\n- V-Bucks earning capability",
      skins: ["Dark Voyager", "Elite Agent", "The Reaper", "Omega (Full Lights)", "Ragnarok", "Drift", "Midas", "Spider-Man"],
      sellerId: sellers[5]._id,
      status: "approved",
      views: 5600,
      favorites: 234,
    },
    {
      game: "Fortnite",
      title: "Budget Fortnite - 50 Skins, Season 5 Account",
      rank: "Division 7",
      level: 450,
      price: 49.99,
      description: "Affordable Fortnite account with decent skin collection.\n\n- 50+ skins\n- Battle Pass Season 5-15\n- Multiple emotes\n- Several exclusive items\n- Email changeable",
      skins: ["Drift", "Ragnarok", "Calamity", "Lynx", "Ice King"],
      sellerId: sellers[4]._id,
      status: "approved",
      views: 2300,
      favorites: 78,
    },

    // ===== GENSHIN IMPACT =====
    {
      game: "Genshin Impact",
      title: "AR 60 Genshin - C6 Raiden, C6 Hu Tao, 30+ 5-Stars",
      rank: "AR 60",
      level: 60,
      price: 499.99,
      description: "Endgame Genshin Impact account with godlike roster.\n\n5-Star Characters:\n- C6 Raiden Shogun\n- C6 Hu Tao\n- C3 Zhongli\n- C2 Nahida\n- C2 Yelan\n- C1 Furina\n- C1 Neuvillette\n- Alhaitham, Kazuha, Ayaka, Ganyu, Xiao\n- 30+ unique 5-star characters total\n\n5-Star Weapons:\n- R5 Engulfing Lightning\n- R3 Staff of Homa\n- R1 Primordial Jade Cutter\n- R1 Aqua Simulacra\n- 15+ 5-star weapons total\n\nSpiral Abyss 36-star cleared every rotation. Well-built artifacts on all main DPS characters.",
      skins: ["C6 Raiden Shogun", "C6 Hu Tao", "C3 Zhongli", "C2 Nahida", "C2 Yelan", "C1 Furina", "C1 Neuvillette", "R5 Engulfing Lightning", "R3 Staff of Homa"],
      sellerId: sellers[2]._id,
      status: "approved",
      featured: true,
      views: 7800,
      favorites: 356,
    },
    {
      game: "Genshin Impact",
      title: "AR 58 Asia - Neuvillette C2 + Furina C1 + Kazuha",
      rank: "AR 58",
      level: 58,
      price: 279.99,
      description: "Strong Genshin account on Asia server.\n\n- Neuvillette C2, Furina C1, Kazuha C0\n- Raiden C0, Zhongli C0, Nahida C0\n- 20+ unique 5-star characters\n- Well-built National team\n- 10+ 5-star weapons\n- 30K+ Primogems saved",
      skins: ["Neuvillette C2", "Furina C1", "Kazuha C0", "Raiden Shogun C0", "Zhongli C0", "Nahida C0"],
      sellerId: sellers[2]._id,
      status: "approved",
      views: 3200,
      favorites: 145,
    },
    {
      game: "Genshin Impact",
      title: "AR 55 Starter - Hu Tao + Zhongli + Staff of Homa",
      rank: "AR 55",
      level: 55,
      price: 89.99,
      description: "Mid-game Genshin account with solid Hu Tao team.\n\n- Hu Tao C1 + Staff of Homa\n- Zhongli C0\n- Xingqiu C6\n- 10 unique 5-stars\n- Inazuma fully explored\n- Good artifact sets",
      skins: ["Hu Tao C1", "Zhongli C0", "Staff of Homa", "Xingqiu C6"],
      sellerId: sellers[6]._id,
      status: "approved",
      views: 1800,
      favorites: 67,
    },

    // ===== APEX LEGENDS =====
    {
      game: "Apex Legends",
      title: "Apex Predator Account - All Heirlooms, 4K/20K Badges",
      rank: "Predator",
      level: 500,
      price: 449.99,
      description: "Top-tier Apex Predator account fully loaded.\n\n- Current Season Predator\n- ALL Heirlooms unlocked (Wraith, Octane, Pathfinder, Bloodhound, Lifeline, Bangalore, Caustic, Mirage)\n- 4K Damage + 20 Kill badge on: Wraith, Pathfinder, Horizon, Octane\n- Multiple Animated banners\n- 150+ Legendary skins\n- Level 500 with Prestige\n- Original email access",
      skins: ["Wraith Heirloom", "Octane Heirloom", "Pathfinder Heirloom", "Bloodhound Heirloom", "Lifeline Heirloom", "Voidwalker Wraith", "Airship Assassin Wraith"],
      sellerId: sellers[0]._id,
      status: "approved",
      featured: true,
      views: 5600,
      favorites: 278,
    },
    {
      game: "Apex Legends",
      title: "Masters Account - Wraith Heirloom + 4K Badge",
      rank: "Masters",
      level: 450,
      price: 159.99,
      description: "Masters Apex account with Wraith main focus.\n\n- Masters rank (multiple seasons)\n- Wraith Heirloom\n- 4K damage badge on Wraith\n- 80+ Legendary skins\n- Level 450+\n- Good ranked stats",
      skins: ["Wraith Heirloom", "Voidwalker Wraith", "Marble Goddess Wraith", "Phasewalker Wraith"],
      sellerId: sellers[5]._id,
      status: "approved",
      views: 2100,
      favorites: 89,
    },
    {
      game: "Apex Legends",
      title: "Diamond Account - 2 Heirlooms, 100+ Legendaries",
      rank: "Diamond",
      level: 380,
      price: 99.99,
      description: "Solid Diamond Apex account with great cosmetics.\n\n- Diamond rank\n- Octane + Pathfinder Heirlooms\n- 100+ Legendary skins\n- Multiple season badges\n- Level 380",
      skins: ["Octane Heirloom", "Pathfinder Heirloom", "El Diablo Octane", "War Machine Pathfinder"],
      sellerId: sellers[4]._id,
      status: "approved",
      views: 1340,
      favorites: 45,
    },

    // ===== OVERWATCH 2 =====
    {
      game: "Overwatch 2",
      title: "Top 500 Overwatch 2 - OG Skins from 2016, Golden Guns",
      rank: "Top 500",
      level: 2800,
      price: 349.99,
      description: "Veteran Top 500 Overwatch 2 account from the original game launch.\n\n- Top 500 peak (4500+ SR)\n- ALL golden weapons unlocked\n- OG 2016 skins (Pink Mercy, Noire Widowmaker, etc.)\n- All OWL skins from Season 1-5\n- 200+ legendary skins\n- Original owner, clean history",
      skins: ["Pink Mercy", "Noire Widowmaker", "All Golden Weapons", "OWL Season 1 Skins", "BlizzCon Skins", "Atlantic Mercy"],
      sellerId: sellers[1]._id,
      status: "approved",
      views: 4200,
      favorites: 198,
    },
    {
      game: "Overwatch 2",
      title: "Grandmaster OW2 - 100+ Legendaries, 15 Golden Guns",
      rank: "Grandmaster",
      level: 1500,
      price: 149.99,
      description: "GM Overwatch 2 account with great cosmetics.\n\n- Grandmaster 1 current rank\n- 15 golden weapons\n- 100+ legendary skins\n- Multiple mythic skins\n- All heroes unlocked\n- Battle Pass skins from Season 1-8",
      skins: ["Mythic Genji", "Mythic Ana", "15 Golden Weapons", "Halloween Terror Collection"],
      sellerId: sellers[5]._id,
      status: "approved",
      views: 1800,
      favorites: 72,
    },

    // ===== ROBLOX =====
    {
      game: "Roblox",
      title: "Stacked Roblox Account - 50K Robux, Limiteds, Headless",
      rank: "Premium",
      level: 1,
      price: 399.99,
      description: "Premium Roblox account with massive inventory.\n\n- 50,000+ Robux balance\n- Headless Horseman\n- Korblox Deathspeaker\n- Multiple Limited items worth 100K+ RAP\n- Premium membership active\n- 5+ year old account\n- 200+ games favorited\n- Multiple badges and awards",
      skins: ["Headless Horseman", "Korblox Deathspeaker", "Dominus Praefectus", "Valkyrie Helm", "Sparkle Time Fedora"],
      sellerId: sellers[2]._id,
      status: "approved",
      views: 9800,
      favorites: 567,
    },
    {
      game: "Roblox",
      title: "Blox Fruits Max Level - All Fruits, V4 Race",
      rank: "Max Level",
      level: 2550,
      price: 79.99,
      description: "Maxed out Blox Fruits account.\n\n- Max Level 2550\n- All Mythical fruits in storage\n- V4 Race awakened\n- All fighting styles mastered\n- Dragon, Leopard, T-Rex fruits\n- Full accessory collection",
      skins: ["Dragon Fruit", "Leopard Fruit", "T-Rex Fruit", "Spirit Fruit", "Kitsune Fruit"],
      sellerId: sellers[6]._id,
      status: "approved",
      views: 6700,
      favorites: 345,
    },

    // ===== MINECRAFT =====
    {
      game: "Minecraft",
      title: "OG Minecraft Java + Bedrock - Cape Account, 2012",
      rank: "OG Cape",
      level: 1,
      price: 149.99,
      description: "Original 2012 Minecraft account with rare cape.\n\n- Minecon 2012 Cape (extremely rare)\n- Java + Bedrock editions\n- Original username (3 characters)\n- Migration cape included\n- Clean account\n- Full email access",
      skins: ["Minecon 2012 Cape", "Migration Cape", "3-Char Username"],
      sellerId: sellers[1]._id,
      status: "approved",
      views: 5400,
      favorites: 234,
    },
    {
      game: "Minecraft",
      title: "Hypixel MVP++ Account - Level 250+, Ranked Bedwars",
      rank: "MVP++",
      level: 250,
      price: 59.99,
      description: "High-level Hypixel account with MVP++ rank.\n\n- MVP++ rank (lifetime)\n- Network Level 250+\n- Bedwars Level 200+ (Star)\n- Skyblock Profile with 50M+ coins\n- Multiple game stats\n- Java + Bedrock",
      skins: ["MVP++ Rank", "Bedwars 200 Star", "Skyblock 50M+ Profile"],
      sellerId: sellers[4]._id,
      status: "approved",
      views: 2800,
      favorites: 112,
    },

    // ===== GTA V ONLINE =====
    {
      game: "GTA V Online",
      title: "GTA Online Modded Account - $500M, Level 500, All Properties",
      rank: "Level 500",
      level: 500,
      price: 69.99,
      description: "Loaded GTA V Online account.\n\n- $500M+ in-game cash\n- Level 500+\n- All properties owned (CEO office, bunker, nightclub, facility, agency)\n- 100+ cars including Deluxo, Oppressor Mk2, Toreador\n- All weapons and upgrades\n- All businesses fully upgraded\n- Clean account, no ban history",
      skins: ["$500M Cash", "All Properties", "100+ Vehicles", "All Weapons Maxed"],
      sellerId: sellers[5]._id,
      status: "approved",
      views: 7200,
      favorites: 389,
    },
    {
      game: "GTA V Online",
      title: "Fresh GTA Online - Level 200, $100M, 30+ Cars",
      rank: "Level 200",
      level: 200,
      price: 29.99,
      description: "Solid GTA Online account.\n\n- Level 200\n- $100M cash\n- Key properties (CEO, Bunker, Nightclub)\n- 30+ vehicles\n- All weapons unlocked",
      skins: ["$100M Cash", "CEO Office", "Bunker", "Nightclub", "30+ Vehicles"],
      sellerId: sellers[3]._id,
      status: "approved",
      views: 3400,
      favorites: 156,
    },

    // ===== CALL OF DUTY =====
    {
      game: "Call of Duty",
      title: "MW3/Warzone Account - Orion Camo, Damascus, Dark Aether",
      rank: "Prestige Master",
      level: 1000,
      price: 129.99,
      description: "Ultimate Call of Duty account across multiple titles.\n\n- MW3: Orion Mastery Camo\n- MW2: Polyatomic + Orion\n- Warzone: Ranked top 250 peak\n- Damascus Camo (MW 2019)\n- Dark Aether (Cold War)\n- All operators unlocked\n- 100+ blueprints\n- Activision account with full history",
      skins: ["Orion Camo", "Damascus Camo", "Dark Aether Camo", "Polyatomic Camo", "100+ Blueprints"],
      sellerId: sellers[0]._id,
      status: "approved",
      views: 4100,
      favorites: 178,
    },

    // ===== PUBG =====
    {
      game: "PUBG",
      title: "PUBG Account - Conqueror Rank, Glacier M416, Premium Skins",
      rank: "Conqueror",
      level: 80,
      price: 199.99,
      description: "Premium PUBG Mobile/PC account.\n\n- Conqueror rank (multiple seasons)\n- Glacier M416 (Max Level)\n- 100+ outfit sets\n- Multiple mythic items\n- All royale pass rewards Season 1-30\n- RP ranks maxed",
      skins: ["Glacier M416 Max", "Pharaoh X-Suit", "Blood Raven X-Suit", "Mummy Set", "100+ Outfits"],
      sellerId: sellers[6]._id,
      status: "approved",
      views: 3600,
      favorites: 167,
    },

    // ===== DOTA 2 =====
    {
      game: "Dota 2",
      title: "Immortal Rank Dota 2 - Arcanas Collection, 8K MMR",
      rank: "Immortal",
      level: 150,
      price: 349.99,
      description: "High MMR Immortal Dota 2 account.\n\n- 8000+ MMR (Immortal rank)\n- All Arcana items owned\n- Multiple Collector's Cache sets\n- Dota Plus subscriber\n- Battle Pass levels 1000+ (TI10, TI11)\n- $2000+ inventory value\n- Clean behavior score (10,000)",
      skins: ["Phantom Assassin Arcana", "Pudge Arcana", "Rubick Arcana", "Anti-Mage Persona", "Dragon Knight Persona", "All TI Aegis"],
      sellerId: sellers[1]._id,
      status: "approved",
      views: 2800,
      favorites: 134,
    },

    // ===== ROCKET LEAGUE =====
    {
      game: "Rocket League",
      title: "SSL Rocket League - Alpha Items, TW Octane, Full Inventory",
      rank: "Supersonic Legend",
      level: 1800,
      price: 799.99,
      description: "Top-tier Rocket League account with Alpha items.\n\n- Supersonic Legend (SSL) in 2v2 and 3v3\n- Alpha Boost (Gold Rush)\n- Alpha Wheels (Goldstone)\n- Titanium White Octane\n- TW Apex Wheels\n- Full painted Octane set\n- 500+ items\n- Est. 2015 title",
      skins: ["Alpha Boost", "Alpha Wheels", "TW Octane", "TW Apex", "TW Zomba", "Full Octane Set", "Black Dieci"],
      sellerId: sellers[0]._id,
      status: "approved",
      views: 5100,
      favorites: 267,
    },

    // ===== FIFA / EA FC =====
    {
      game: "EA FC 25",
      title: "EA FC 25 - 10M Coins, TOTY Squad, Icon Collection",
      rank: "Division 1",
      level: 1,
      price: 199.99,
      description: "Stacked EA FC 25 (FIFA) account.\n\n- 10M+ FUT coins\n- Full TOTY squad\n- Multiple Icons (Pele, Maradona, Ronaldo R9)\n- Division 1 Rivals rank\n- Weekend League rank 1 finishes\n- All SBCs completed\n- 500+ players in club",
      skins: ["TOTY Mbappe", "TOTY Haaland", "Icon Pele", "Icon Maradona", "Icon R9", "10M Coins"],
      sellerId: sellers[5]._id,
      status: "approved",
      views: 4500,
      favorites: 198,
    },

    // ===== MOBILE LEGENDS =====
    {
      game: "Mobile Legends",
      title: "Mythical Glory MLBB - 100+ Heroes, Collector Skins",
      rank: "Mythical Glory",
      level: 80,
      price: 159.99,
      description: "Top-tier Mobile Legends account.\n\n- Mythical Glory 1000+ points\n- 100+ heroes owned\n- 15+ Collector skins\n- 5+ Legend skins\n- 50+ Epic skins\n- Multiple season rewards\n- Emblem maxed out",
      skins: ["Granger Collector", "Gusion Collector", "Lancelot Collector", "Fanny Legend", "Alucard Legend", "50+ Epic Skins"],
      sellerId: sellers[2]._id,
      status: "approved",
      views: 5200,
      favorites: 234,
    },

    // ===== HONKAI STAR RAIL =====
    {
      game: "Honkai Star Rail",
      title: "Trailblaze Level 70 - E6 Acheron, E2 Robin, Stacked",
      rank: "TL 70",
      level: 70,
      price: 399.99,
      description: "Endgame Honkai Star Rail account.\n\n5-Star Characters:\n- E6 Acheron\n- E2 Robin\n- E1 Firefly\n- E1 Feixiao\n- Sunday E0\n- Rappa E0\n- 25+ unique 5-star characters\n\n5-Star Light Cones:\n- S5 Acheron LC\n- Multiple signature LCs\n\n- Memory of Chaos 12 cleared\n- Pure Fiction 4 cleared\n- 50,000+ Stellar Jade saved",
      skins: ["E6 Acheron", "E2 Robin", "E1 Firefly", "E1 Feixiao", "Sunday E0", "S5 Acheron LC"],
      sellerId: sellers[2]._id,
      status: "approved",
      views: 6100,
      favorites: 289,
    },

    // ===== CLASH OF CLANS =====
    {
      game: "Clash of Clans",
      title: "Max TH16 Clash of Clans - Full Max, 6 Builders",
      rank: "Champion 1",
      level: 250,
      price: 119.99,
      description: "Fully maxed TH16 Clash of Clans account.\n\n- Town Hall 16 fully maxed\n- All troops, spells, heroes maxed\n- 6 builders\n- All hero equipment\n- Champion 1 trophies\n- Level 250+ XP\n- Clan Capital contributions 500K+\n- Multiple Gold Pass skins",
      skins: ["All Hero Skins", "6 Builders", "Max TH16", "Champion 1"],
      sellerId: sellers[6]._id,
      status: "approved",
      views: 4800,
      favorites: 210,
    },

    // ===== CLASH ROYALE =====
    {
      game: "Clash Royale",
      title: "Max Clash Royale - Level 15, All Cards Maxed, 8K Trophies",
      rank: "Ultimate Champion",
      level: 15,
      price: 89.99,
      description: "Fully maxed Clash Royale account.\n\n- King Level 15\n- All cards maxed (Level 15)\n- 8000+ trophies (Ultimate Champion)\n- All emotes collected (200+)\n- Multiple tournament badges\n- All tower skins",
      skins: ["All Cards Maxed", "200+ Emotes", "All Tower Skins", "8K Trophies"],
      sellerId: sellers[4]._id,
      status: "approved",
      views: 3100,
      favorites: 145,
    },
  ];

  const listings = await Listing.create(rawListings.map(withImages));

  // ============ REVIEWS ============

  const reviewData = [
    { userId: buyers[0]._id, sellerId: sellers[0]._id, rating: 5, comment: "Amazing seller! Got my Valorant account instantly. Everything was exactly as described. Highly recommend!" },
    { userId: buyers[1]._id, sellerId: sellers[0]._id, rating: 5, comment: "Super fast delivery and the account had even more skins than listed. Will buy again!" },
    { userId: buyers[2]._id, sellerId: sellers[0]._id, rating: 4, comment: "Good account, took a few hours for delivery but everything was legit." },
    { userId: buyers[0]._id, sellerId: sellers[1]._id, rating: 5, comment: "Best LoL account I've ever bought. All skins were there, clean history. Perfect!" },
    { userId: buyers[1]._id, sellerId: sellers[1]._id, rating: 5, comment: "The Fortnite account was insane! So many rare skins. Very happy with purchase." },
    { userId: buyers[2]._id, sellerId: sellers[1]._id, rating: 4, comment: "Great CS2 account. Inventory was as described. Good seller." },
    { userId: buyers[0]._id, sellerId: sellers[2]._id, rating: 5, comment: "Genshin account was even better than expected. All characters fully built!" },
    { userId: buyers[1]._id, sellerId: sellers[2]._id, rating: 5, comment: "Incredible HSR account. Fast delivery, great communication." },
    { userId: buyers[0]._id, sellerId: sellers[3]._id, rating: 4, comment: "Good smurf account for the price. Quick delivery." },
    { userId: buyers[1]._id, sellerId: sellers[4]._id, rating: 4, comment: "Decent account. Took a bit longer to deliver but all good in the end." },
    { userId: buyers[2]._id, sellerId: sellers[5]._id, rating: 5, comment: "Professional seller. Account was exactly as described. Would recommend!" },
    { userId: buyers[0]._id, sellerId: sellers[6]._id, rating: 4, comment: "Nice Roblox account. Everything was there. Good experience overall." },
  ];

  await Review.create(reviewData);

  // ============ TRANSACTIONS ============

  const transactionData = [
    { buyerId: buyers[0]._id, sellerId: sellers[0]._id, listingId: listings[2]._id, price: 59.99, status: "completed" },
    { buyerId: buyers[1]._id, sellerId: sellers[1]._id, listingId: listings[8]._id, price: 12.99, status: "completed" },
    { buyerId: buyers[2]._id, sellerId: sellers[5]._id, listingId: listings[23]._id, price: 149.99, status: "completed" },
    { buyerId: buyers[0]._id, sellerId: sellers[2]._id, listingId: listings[18]._id, price: 89.99, status: "completed" },
    { buyerId: buyers[1]._id, sellerId: sellers[4]._id, listingId: listings[3]._id, price: 29.99, status: "pending" },
  ];

  await Transaction.create(transactionData);

  console.log("\n========================================");
  console.log("   SEED COMPLETED SUCCESSFULLY!");
  console.log("========================================\n");
  console.log(`Users created:    ${sellers.length + buyers.length + 1}`);
  console.log(`Listings created: ${listings.length}`);
  console.log(`Reviews created:  ${reviewData.length}`);
  console.log(`Transactions:     ${transactionData.length}`);
  console.log("\n--- Login Credentials ---");
  console.log("Admin:  admin@gamevault.com / admin123");
  console.log("Seller: shadow@test.com / password123");
  console.log("Seller: nexus@test.com / password123");
  console.log("Buyer:  john@test.com / password123");
  console.log("========================================\n");

  await mongoose.disconnect();
  process.exit(0);
};

seedData().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

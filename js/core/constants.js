/**
 * @file constants.js
 * @description Game configuration constants and block definitions.
 * Frozen objects - single source of truth for all game parameters.
 */

'use strict';

// ═══════════════════════════════════════════════════════════════════════
//                           Game Configuration
// ═══════════════════════════════════════════════════════════════════════

const CONFIG = Object.freeze({
    TILE_SIZE: 16,
    WORLD_WIDTH: 600,
    WORLD_HEIGHT: 300,
    GRAVITY: 0.42,
    MAX_FALL_SPEED: 14,
    PLAYER_SPEED: 3.2,
    SPRINT_MULT: 1.5,
    SPRINT_HOLD_MS: 180,
    SPRINT_BOOST_MS: 220,
    SPRINT_BOOST_ACCEL_MULT: 1.65,
    SPRINT_KICK: 1.6,
    SPRINT_VFX_MS: 280,
    PERFECT_LAND_MS: 100,
    AIR_INERTIA_MULT: 1.18,
    SPRINT_LEAN_MS: 160,
    SPRINT_LEAN_ANGLE: 0.20,
    LAND_DUST_COUNT: 12,
    LAND_SHAKE_AMP: 1.8,
    LAND_SHAKE_MS: 110,
    JUMP_FORCE: 9.0,
    AIR_CONTROL: 0.65,
    FRICTION: 0.83,
    REACH_DISTANCE: 5,
    LIGHT_LEVELS: 16,
    DAY_LENGTH: 120000,
    SURFACE_LEVEL: 0.25,
    UNDERGROUND_LEVEL: 0.38,
    CAVERN_LEVEL: 0.58,
    UNDERWORLD_LEVEL: 0.90
});

// Alias for patches that use CFG
const CFG = CONFIG;

// ═══════════════════════════════════════════════════════════════════════
//                           Block System
// ═══════════════════════════════════════════════════════════════════════

const BLOCK = Object.freeze({
    AIR: 0, DIRT: 1, GRASS: 2, STONE: 3, WOOD: 4, LEAVES: 5,
    SAND: 6, SNOW: 7, ICE: 8, MUD: 9, CLAY: 10, LOG: 11,
    COPPER_ORE: 12, IRON_ORE: 13, SILVER_ORE: 14, GOLD_ORE: 15,
    DIAMOND_ORE: 16, HELLSTONE: 17, OBSIDIAN: 18,
    COBBLESTONE: 19, MOSSY_STONE: 20, GRANITE: 21, MARBLE: 22,
    PLANKS: 23, BRICK: 24, GLASS: 25, TORCH: 26,
    WATER: 27, LAVA: 28, ASH: 29, BEDROCK: 30,
    MUSHROOM: 31, FLOWER_RED: 32, FLOWER_YELLOW: 33, TALL_GRASS: 34,
    CACTUS: 35, SNOW_GRASS: 36, JUNGLE_GRASS: 37, CRYSTAL: 38,
    AMETHYST: 39, RUBY_ORE: 40, EMERALD_ORE: 41, SAPPHIRE_ORE: 42,
    GLOWSTONE: 43, MUSHROOM_GIANT: 44, VINE: 45, CORAL: 46,
    SANDSTONE: 47, RED_SAND: 48, GRAVEL: 49, LIMESTONE: 50,
    SLATE: 51, BASALT: 52, FROZEN_STONE: 53, MOSS: 54,
    SPIDER_WEB: 55, BONE: 56, TREASURE_CHEST: 57, LANTERN: 58,
    PINK_FLOWER: 59, BLUE_FLOWER: 60, SUNFLOWER: 61, FERN: 62,
    BAMBOO: 63, PALM_LOG: 64, PALM_LEAVES: 65, CHERRY_LOG: 66,
    CHERRY_LEAVES: 67, PINE_LOG: 68, PINE_LEAVES: 69, STALAGMITE: 70,
    STALACTITE: 71, UNDERGROUND_MUSHROOM: 72, GLOWING_MOSS: 73,
    METEORITE: 74, TITANIUM_ORE: 75, COBALT_ORE: 76, MYTHRIL_ORE: 77,
    ORICHALCUM_ORE: 78, ADAMANTITE_ORE: 79, CHLOROPHYTE_ORE: 80,
    LUMINITE_ORE: 81, CRIMSON_STONE: 82, CORRUPTION_STONE: 83,
    HALLOW_STONE: 84, PEARLSTONE: 85, EBONSTONE: 86,
    JUNGLE_TEMPLE_BRICK: 87, LIHZAHRD_BRICK: 88, DUNGEON_BRICK: 89,
    CLOUD: 90, RAIN_CLOUD: 91, SNOW_CLOUD: 92,
    LIVING_WOOD: 93, LIVING_LEAF: 94, MAHOGANY_LOG: 95, MAHOGANY_LEAVES: 96,
    BOREAL_LOG: 97, SHADEWOOD_LOG: 98, PEARLWOOD_LOG: 99,
    HONEY_BLOCK: 100, HIVE: 101, BEE_NEST: 102,
    SPIDER_NEST: 103, COBALT_BRICK: 104, MYTHRIL_BRICK: 105,
    GOLD_BRICK: 106, SILVER_BRICK: 107, COPPER_BRICK: 108,
    PLATINUM_ORE: 109, TUNGSTEN_ORE: 110, LEAD_ORE: 111, TIN_ORE: 112,
    METEORITE_BRICK: 113, HELLSTONE_BRICK: 114,
    LIFE_CRYSTAL: 115, MANA_CRYSTAL: 116, HEART_CRYSTAL: 117,
    ALTAR: 118, DEMON_ALTAR: 119, CRIMSON_ALTAR: 120,
    SUNPLATE: 121, MOONPLATE: 122, STARFALL: 123,
    ROSE: 124, TULIP: 125, ORCHID: 126, LILY: 127,
    SEAWEED: 128, KELP: 129, SEA_OATS: 130,
    PALM_TREE_TOP: 131, GIANT_TREE_LOG: 132,
    HONEY_DRIP: 133, SLIME_BLOCK: 134, GEL_BLOCK: 135,
    RAINBOW_BRICK: 136, CONFETTI_BLOCK: 137, PARTY_BLOCK: 138,
    PUMPKIN: 139, HAY: 140, SCARECROW: 141,
    GRAVESTONE: 142, CROSS: 143, SKULL_BLOCK: 144,
    ROPE: 145, CHAIN: 146, WEB_ROPE: 147,
    PLATFORMS_WOOD: 148, PLATFORMS_STONE: 149, PLATFORMS_METAL: 150,
    MUSHROOM_GRASS: 151, JUNGLE_SPORE: 152, NATURE_SHRINE: 153,
    FIRE_BLOSSOM: 154, MOONGLOW: 155, DAYBLOOM: 156, WATERLEAF: 157,
    DEATHWEED: 158, BLINKROOT: 159, SHIVERTHORN: 160, FIREBLOSSOM: 161
});

// ═══════════════════════════════════════════════════════════════════════
//                     Block Data (name, properties, color)
// ═══════════════════════════════════════════════════════════════════════

const BLOCK_DATA = {
    [BLOCK.AIR]: { name: 'Air', solid: false, transparent: true, light: 0, hardness: 0 },
    [BLOCK.DIRT]: { name: 'Dirt', solid: true, transparent: false, light: 0, hardness: 1, color: '#8B6914' },
    [BLOCK.GRASS]: { name: 'Grass', solid: true, transparent: false, light: 0, hardness: 1, color: '#4CAF50' },
    [BLOCK.STONE]: { name: 'Stone', solid: true, transparent: false, light: 0, hardness: 3, color: '#78909C' },
    [BLOCK.WOOD]: { name: 'Wood', solid: true, transparent: false, light: 0, hardness: 2, color: '#A1887F' },
    [BLOCK.LEAVES]: { name: 'Leaves', solid: false, transparent: true, light: 0, hardness: 0.5, color: '#66BB6A' },
    [BLOCK.SAND]: { name: 'Sand', solid: true, transparent: false, light: 0, hardness: 0.8, color: '#FFE082' },
    [BLOCK.SNOW]: { name: 'Snow', solid: true, transparent: false, light: 0, hardness: 0.5, color: '#ECEFF1' },
    [BLOCK.ICE]: { name: 'Ice', solid: true, transparent: true, light: 0, hardness: 1.5, color: '#81D4FA' },
    [BLOCK.MUD]: { name: 'Mud', solid: true, transparent: false, light: 0, hardness: 0.8, color: '#6D4C41' },
    [BLOCK.CLAY]: { name: 'Clay', solid: true, transparent: false, light: 0, hardness: 1.2, color: '#BCAAA4' },
    [BLOCK.LOG]: { name: 'Log', solid: true, transparent: false, light: 0, hardness: 2, color: '#5D4037' },
    [BLOCK.COPPER_ORE]: { name: 'Copper Ore', solid: true, transparent: false, light: 0, hardness: 4, color: '#FF7043' },
    [BLOCK.IRON_ORE]: { name: 'Iron Ore', solid: true, transparent: false, light: 0, hardness: 5, color: '#90A4AE' },
    [BLOCK.SILVER_ORE]: { name: 'Silver Ore', solid: true, transparent: false, light: 1, hardness: 5.5, color: '#CFD8DC' },
    [BLOCK.GOLD_ORE]: { name: 'Gold Ore', solid: true, transparent: false, light: 2, hardness: 6, color: '#FFD54F' },
    [BLOCK.DIAMOND_ORE]: { name: 'Diamond Ore', solid: true, transparent: false, light: 4, hardness: 8, color: '#4DD0E1' },
    [BLOCK.HELLSTONE]: { name: 'Hellstone', solid: true, transparent: false, light: 6, hardness: 10, color: '#FF5722' },
    [BLOCK.OBSIDIAN]: { name: 'Obsidian', solid: true, transparent: false, light: 0, hardness: 15, color: '#37474F' },
    [BLOCK.COBBLESTONE]: { name: 'Cobblestone', solid: true, transparent: false, light: 0, hardness: 3, color: '#78909C' },
    [BLOCK.MOSSY_STONE]: { name: 'Mossy Stone', solid: true, transparent: false, light: 0, hardness: 3, color: '#689F38' },
    [BLOCK.GRANITE]: { name: 'Granite', solid: true, transparent: false, light: 0, hardness: 4, color: '#A1887F' },
    [BLOCK.MARBLE]: { name: 'Marble', solid: true, transparent: false, light: 1, hardness: 4, color: '#FAFAFA' },
    [BLOCK.PLANKS]: { name: 'Planks', solid: true, transparent: false, light: 0, hardness: 2, color: '#BCAAA4' },
    [BLOCK.BRICK]: { name: 'Brick', solid: true, transparent: false, light: 0, hardness: 4, color: '#E57373' },
    [BLOCK.GLASS]: { name: 'Glass', solid: true, transparent: true, light: 0, hardness: 0.3, color: '#E1F5FE' },
    [BLOCK.TORCH]: { name: 'Torch', solid: false, transparent: true, light: 14, hardness: 0.1, color: '#FFEB3B' },
    [BLOCK.WATER]: { name: 'Water', solid: false, transparent: true, light: 0, hardness: 0, liquid: true, color: '#42A5F5' },
    [BLOCK.LAVA]: { name: 'Lava', solid: false, transparent: true, light: 15, hardness: 0, liquid: true, color: '#FF6D00' },
    [BLOCK.ASH]: { name: 'Ash', solid: true, transparent: false, light: 0, hardness: 0.8, color: '#455A64' },
    [BLOCK.BEDROCK]: { name: 'Bedrock', solid: true, transparent: false, light: 0, hardness: Infinity, color: '#263238' },
    [BLOCK.MUSHROOM]: { name: 'Mushroom', solid: false, transparent: true, light: 2, hardness: 0, color: '#EC407A' },
    [BLOCK.FLOWER_RED]: { name: 'Red Flower', solid: false, transparent: true, light: 0, hardness: 0, color: '#EF5350' },
    [BLOCK.FLOWER_YELLOW]: { name: 'Yellow Flower', solid: false, transparent: true, light: 0, hardness: 0, color: '#FFEE58' },
    [BLOCK.TALL_GRASS]: { name: 'Tall Grass', solid: false, transparent: true, light: 0, hardness: 0, color: '#9CCC65' },
    [BLOCK.CACTUS]: { name: 'Cactus', solid: true, transparent: false, light: 0, hardness: 1, color: '#7CB342' },
    [BLOCK.SNOW_GRASS]: { name: 'Snow Grass', solid: true, transparent: false, light: 0, hardness: 1, color: '#ECEFF1' },
    [BLOCK.JUNGLE_GRASS]: { name: 'Jungle Grass', solid: true, transparent: false, light: 0, hardness: 1, color: '#43A047' },
    [BLOCK.CRYSTAL]: { name: 'Crystal', solid: true, transparent: true, light: 8, hardness: 5, color: '#CE93D8' },
    [BLOCK.AMETHYST]: { name: 'Amethyst', solid: true, transparent: true, light: 6, hardness: 6, color: '#9C27B0' },
    [BLOCK.RUBY_ORE]: { name: 'Ruby Ore', solid: true, transparent: false, light: 3, hardness: 7, color: '#E91E63' },
    [BLOCK.EMERALD_ORE]: { name: 'Emerald Ore', solid: true, transparent: false, light: 3, hardness: 7, color: '#4CAF50' },
    [BLOCK.SAPPHIRE_ORE]: { name: 'Sapphire Ore', solid: true, transparent: false, light: 3, hardness: 7, color: '#2196F3' },
    [BLOCK.GLOWSTONE]: { name: 'Glowstone', solid: true, transparent: true, light: 12, hardness: 2, color: '#FFC107' },
    [BLOCK.MUSHROOM_GIANT]: { name: 'Giant Mushroom', solid: true, transparent: false, light: 3, hardness: 1, color: '#8E24AA' },
    [BLOCK.VINE]: { name: 'Vine', solid: false, transparent: true, light: 0, hardness: 0.1, color: '#2E7D32' },
    [BLOCK.CORAL]: { name: 'Coral', solid: true, transparent: false, light: 2, hardness: 1, color: '#FF7043' },
    [BLOCK.SANDSTONE]: { name: 'Sandstone', solid: true, transparent: false, light: 0, hardness: 2.5, color: '#D4A574' },
    [BLOCK.RED_SAND]: { name: 'Red Sand', solid: true, transparent: false, light: 0, hardness: 0.8, color: '#C75B39' },
    [BLOCK.GRAVEL]: { name: 'Gravel', solid: true, transparent: false, light: 0, hardness: 1, color: '#757575' },
    [BLOCK.LIMESTONE]: { name: 'Limestone', solid: true, transparent: false, light: 0, hardness: 2, color: '#E8DCC4' },
    [BLOCK.SLATE]: { name: 'Slate', solid: true, transparent: false, light: 0, hardness: 3, color: '#546E7A' },
    [BLOCK.BASALT]: { name: 'Basalt', solid: true, transparent: false, light: 0, hardness: 4, color: '#37474F' },
    [BLOCK.FROZEN_STONE]: { name: 'Frozen Stone', solid: true, transparent: true, light: 1, hardness: 3, color: '#B3E5FC' },
    [BLOCK.MOSS]: { name: 'Moss', solid: false, transparent: true, light: 0, hardness: 0.1, color: '#558B2F' },
    [BLOCK.SPIDER_WEB]: { name: 'Spider Web', solid: false, transparent: true, light: 0, hardness: 0.1, color: '#EEEEEE' },
    [BLOCK.BONE]: { name: 'Bone', solid: true, transparent: false, light: 0, hardness: 2, color: '#EFEBE9' },
    [BLOCK.TREASURE_CHEST]: { name: 'Treasure Chest', solid: true, transparent: false, light: 4, hardness: 3, color: '#8D6E63' },
    [BLOCK.LANTERN]: { name: 'Lantern', solid: false, transparent: true, light: 14, hardness: 0.5, color: '#FF9800' },
    [BLOCK.PINK_FLOWER]: { name: 'Pink Flower', solid: false, transparent: true, light: 0, hardness: 0, color: '#F48FB1' },
    [BLOCK.BLUE_FLOWER]: { name: 'Blue Flower', solid: false, transparent: true, light: 0, hardness: 0, color: '#64B5F6' },
    [BLOCK.SUNFLOWER]: { name: 'Sunflower', solid: false, transparent: true, light: 1, hardness: 0, color: '#FFEB3B' },
    [BLOCK.FERN]: { name: 'Fern', solid: false, transparent: true, light: 0, hardness: 0, color: '#66BB6A' },
    [BLOCK.BAMBOO]: { name: 'Bamboo', solid: true, transparent: false, light: 0, hardness: 1, color: '#7CB342' },
    [BLOCK.PALM_LOG]: { name: 'Palm Log', solid: true, transparent: false, light: 0, hardness: 2, color: '#A1887F' },
    [BLOCK.PALM_LEAVES]: { name: 'Palm Leaves', solid: false, transparent: true, light: 0, hardness: 0.3, color: '#8BC34A' },
    [BLOCK.CHERRY_LOG]: { name: 'Cherry Log', solid: true, transparent: false, light: 0, hardness: 2, color: '#795548' },
    [BLOCK.CHERRY_LEAVES]: { name: 'Cherry Leaves', solid: false, transparent: true, light: 1, hardness: 0.3, color: '#F8BBD9' },
    [BLOCK.PINE_LOG]: { name: 'Pine Log', solid: true, transparent: false, light: 0, hardness: 2, color: '#4E342E' },
    [BLOCK.PINE_LEAVES]: { name: 'Pine Needles', solid: false, transparent: true, light: 0, hardness: 0.3, color: '#1B5E20' },
    [BLOCK.STALAGMITE]: { name: 'Stalagmite', solid: true, transparent: false, light: 0, hardness: 2, color: '#8D6E63' },
    [BLOCK.STALACTITE]: { name: 'Stalactite', solid: true, transparent: false, light: 0, hardness: 2, color: '#A1887F' },
    [BLOCK.UNDERGROUND_MUSHROOM]: { name: 'Underground Mushroom', solid: false, transparent: true, light: 5, hardness: 0, color: '#7E57C2' },
    [BLOCK.GLOWING_MOSS]: { name: 'Glowing Moss', solid: false, transparent: true, light: 8, hardness: 0.1, color: '#00E676' },
    [BLOCK.METEORITE]: { name: 'Meteorite', solid: true, transparent: false, light: 4, hardness: 12, color: '#8B4513' },
    [BLOCK.TITANIUM_ORE]: { name: 'Titanium Ore', solid: true, transparent: false, light: 2, hardness: 9, color: '#4A6670' },
    [BLOCK.COBALT_ORE]: { name: 'Cobalt Ore', solid: true, transparent: false, light: 2, hardness: 8, color: '#2E86AB' },
    [BLOCK.MYTHRIL_ORE]: { name: 'Mythril Ore', solid: true, transparent: false, light: 3, hardness: 9, color: '#66BB6A' },
    [BLOCK.ORICHALCUM_ORE]: { name: 'Orichalcum Ore', solid: true, transparent: false, light: 3, hardness: 9, color: '#FF69B4' },
    [BLOCK.ADAMANTITE_ORE]: { name: 'Adamantite Ore', solid: true, transparent: false, light: 4, hardness: 10, color: '#DC143C' },
    [BLOCK.CHLOROPHYTE_ORE]: { name: 'Chlorophyte Ore', solid: true, transparent: false, light: 5, hardness: 11, color: '#32CD32' },
    [BLOCK.LUMINITE_ORE]: { name: 'Luminite Ore', solid: true, transparent: false, light: 10, hardness: 15, color: '#00FFFF' },
    [BLOCK.CRIMSON_STONE]: { name: 'Crimson Stone', solid: true, transparent: false, light: 1, hardness: 4, color: '#8B0000' },
    [BLOCK.CORRUPTION_STONE]: { name: 'Corruption Stone', solid: true, transparent: false, light: 1, hardness: 4, color: '#4B0082' },
    [BLOCK.HALLOW_STONE]: { name: 'Hallow Stone', solid: true, transparent: false, light: 3, hardness: 4, color: '#FFD700' },
    [BLOCK.PEARLSTONE]: { name: 'Pearlstone', solid: true, transparent: false, light: 2, hardness: 4, color: '#FFF0F5' },
    [BLOCK.EBONSTONE]: { name: 'Ebonstone', solid: true, transparent: false, light: 0, hardness: 5, color: '#2F1B41' },
    [BLOCK.JUNGLE_TEMPLE_BRICK]: { name: 'Jungle Temple Brick', solid: true, transparent: false, light: 0, hardness: 8, color: '#4A7023' },
    [BLOCK.LIHZAHRD_BRICK]: { name: 'Lihzahrd Brick', solid: true, transparent: false, light: 1, hardness: 10, color: '#8B7355' },
    [BLOCK.DUNGEON_BRICK]: { name: 'Dungeon Brick', solid: true, transparent: false, light: 0, hardness: 6, color: '#4169E1' },
    [BLOCK.CLOUD]: { name: 'Cloud', solid: true, transparent: true, light: 0, hardness: 0.2, color: '#F5F5F5' },
    [BLOCK.RAIN_CLOUD]: { name: 'Rain Cloud', solid: true, transparent: true, light: 0, hardness: 0.2, color: '#708090' },
    [BLOCK.SNOW_CLOUD]: { name: 'Snow Cloud', solid: true, transparent: true, light: 0, hardness: 0.2, color: '#E0FFFF' },
    [BLOCK.LIVING_WOOD]: { name: 'Living Wood', solid: true, transparent: false, light: 1, hardness: 3, color: '#8B4513' },
    [BLOCK.LIVING_LEAF]: { name: 'Living Leaf', solid: false, transparent: true, light: 2, hardness: 0.3, color: '#228B22' },
    [BLOCK.MAHOGANY_LOG]: { name: 'Mahogany', solid: true, transparent: false, light: 0, hardness: 2.5, color: '#C04000' },
    [BLOCK.MAHOGANY_LEAVES]: { name: 'Mahogany Leaves', solid: false, transparent: true, light: 0, hardness: 0.3, color: '#006400' },
    [BLOCK.BOREAL_LOG]: { name: 'Boreal Wood', solid: true, transparent: false, light: 0, hardness: 2, color: '#D2B48C' },
    [BLOCK.SHADEWOOD_LOG]: { name: 'Shadewood', solid: true, transparent: false, light: 0, hardness: 2, color: '#4A3B5C' },
    [BLOCK.PEARLWOOD_LOG]: { name: 'Pearlwood', solid: true, transparent: false, light: 1, hardness: 2, color: '#FFDEAD' },
    [BLOCK.HONEY_BLOCK]: { name: 'Honey Block', solid: true, transparent: true, light: 2, hardness: 0.5, color: '#FFB347' },
    [BLOCK.HIVE]: { name: 'Hive', solid: true, transparent: false, light: 1, hardness: 2, color: '#DAA520' },
    [BLOCK.BEE_NEST]: { name: 'Bee Nest', solid: true, transparent: false, light: 2, hardness: 1.5, color: '#F0E68C' },
    [BLOCK.SPIDER_NEST]: { name: 'Spider Nest', solid: true, transparent: false, light: 0, hardness: 2, color: '#2F2F2F' },
    [BLOCK.COBALT_BRICK]: { name: 'Cobalt Brick', solid: true, transparent: false, light: 1, hardness: 5, color: '#1E90FF' },
    [BLOCK.MYTHRIL_BRICK]: { name: 'Mythril Brick', solid: true, transparent: false, light: 1, hardness: 5, color: '#3CB371' },
    [BLOCK.GOLD_BRICK]: { name: 'Gold Brick', solid: true, transparent: false, light: 2, hardness: 5, color: '#FFD700' },
    [BLOCK.SILVER_BRICK]: { name: 'Silver Brick', solid: true, transparent: false, light: 1, hardness: 5, color: '#C0C0C0' },
    [BLOCK.COPPER_BRICK]: { name: 'Copper Brick', solid: true, transparent: false, light: 0, hardness: 4, color: '#B87333' },
    [BLOCK.PLATINUM_ORE]: { name: 'Platinum Ore', solid: true, transparent: false, light: 2, hardness: 7, color: '#E5E4E2' },
    [BLOCK.TUNGSTEN_ORE]: { name: 'Tungsten Ore', solid: true, transparent: false, light: 1, hardness: 6, color: '#5C5C5C' },
    [BLOCK.LEAD_ORE]: { name: 'Lead Ore', solid: true, transparent: false, light: 0, hardness: 5, color: '#3D3D3D' },
    [BLOCK.TIN_ORE]: { name: 'Tin Ore', solid: true, transparent: false, light: 0, hardness: 4, color: '#D3D3D3' },
    [BLOCK.METEORITE_BRICK]: { name: 'Meteorite Brick', solid: true, transparent: false, light: 3, hardness: 6, color: '#CD5C5C' },
    [BLOCK.HELLSTONE_BRICK]: { name: 'Hellstone Brick', solid: true, transparent: false, light: 5, hardness: 7, color: '#FF4500' },
    [BLOCK.LIFE_CRYSTAL]: { name: 'Life Crystal', solid: true, transparent: true, light: 10, hardness: 3, color: '#FF1493' },
    [BLOCK.MANA_CRYSTAL]: { name: 'Mana Crystal', solid: true, transparent: true, light: 10, hardness: 3, color: '#00BFFF' },
    [BLOCK.HEART_CRYSTAL]: { name: 'Heart Crystal', solid: true, transparent: true, light: 12, hardness: 4, color: '#FF69B4' },
    [BLOCK.ALTAR]: { name: 'Altar', solid: true, transparent: false, light: 5, hardness: 8, color: '#4B0082' },
    [BLOCK.DEMON_ALTAR]: { name: 'Demon Altar', solid: true, transparent: false, light: 6, hardness: 10, color: '#8B008B' },
    [BLOCK.CRIMSON_ALTAR]: { name: 'Crimson Altar', solid: true, transparent: false, light: 6, hardness: 10, color: '#DC143C' },
    [BLOCK.SUNPLATE]: { name: 'Sun Plate', solid: true, transparent: false, light: 8, hardness: 4, color: '#FFD700' },
    [BLOCK.MOONPLATE]: { name: 'Moon Plate', solid: true, transparent: false, light: 6, hardness: 4, color: '#C0C0C0' },
    [BLOCK.STARFALL]: { name: 'Starfall', solid: false, transparent: true, light: 10, hardness: 0, color: '#FFFF00' },
    [BLOCK.ROSE]: { name: 'Rose', solid: false, transparent: true, light: 0, hardness: 0, color: '#FF007F' },
    [BLOCK.TULIP]: { name: 'Tulip', solid: false, transparent: true, light: 0, hardness: 0, color: '#FF6347' },
    [BLOCK.ORCHID]: { name: 'Orchid', solid: false, transparent: true, light: 1, hardness: 0, color: '#DA70D6' },
    [BLOCK.LILY]: { name: 'Lily', solid: false, transparent: true, light: 0, hardness: 0, color: '#FFFAF0' },
    [BLOCK.SEAWEED]: { name: 'Seaweed', solid: false, transparent: true, light: 0, hardness: 0, color: '#2E8B57' },
    [BLOCK.KELP]: { name: 'Kelp', solid: false, transparent: true, light: 0, hardness: 0, color: '#556B2F' },
    [BLOCK.SEA_OATS]: { name: 'Sea Oats', solid: false, transparent: true, light: 0, hardness: 0, color: '#F4A460' },
    [BLOCK.PALM_TREE_TOP]: { name: 'Palm Top', solid: false, transparent: true, light: 0, hardness: 0.3, color: '#32CD32' },
    [BLOCK.GIANT_TREE_LOG]: { name: 'Giant Tree Log', solid: true, transparent: false, light: 0, hardness: 4, color: '#5D4037' },
    [BLOCK.HONEY_DRIP]: { name: 'Honey Drip', solid: false, transparent: true, light: 2, hardness: 0, color: '#FFB90F' },
    [BLOCK.SLIME_BLOCK]: { name: 'Slime Block', solid: true, transparent: true, light: 2, hardness: 1, color: '#00FF7F' },
    [BLOCK.GEL_BLOCK]: { name: 'Gel Block', solid: true, transparent: true, light: 1, hardness: 0.5, color: '#7FFFD4' },
    [BLOCK.RAINBOW_BRICK]: { name: 'Rainbow Brick', solid: true, transparent: false, light: 6, hardness: 4, color: '#FF69B4' },
    [BLOCK.CONFETTI_BLOCK]: { name: 'Confetti', solid: false, transparent: true, light: 0, hardness: 0, color: '#FFD700' },
    [BLOCK.PARTY_BLOCK]: { name: 'Party Block', solid: true, transparent: false, light: 4, hardness: 2, color: '#FF1493' },
    [BLOCK.PUMPKIN]: { name: 'Pumpkin', solid: true, transparent: false, light: 2, hardness: 1, color: '#FF7F00' },
    [BLOCK.HAY]: { name: 'Hay', solid: true, transparent: false, light: 0, hardness: 0.5, color: '#DAA520' },
    [BLOCK.SCARECROW]: { name: 'Scarecrow', solid: true, transparent: false, light: 0, hardness: 1, color: '#8B4513' },
    [BLOCK.GRAVESTONE]: { name: 'Gravestone', solid: true, transparent: false, light: 0, hardness: 3, color: '#696969' },
    [BLOCK.CROSS]: { name: 'Cross', solid: true, transparent: false, light: 0, hardness: 2, color: '#808080' },
    [BLOCK.SKULL_BLOCK]: { name: 'Skull Block', solid: true, transparent: false, light: 0, hardness: 2, color: '#FFFAF0' },
    [BLOCK.ROPE]: { name: 'Rope', solid: false, transparent: true, light: 0, hardness: 0.1, color: '#DEB887' },
    [BLOCK.CHAIN]: { name: 'Chain', solid: false, transparent: true, light: 0, hardness: 1, color: '#A9A9A9' },
    [BLOCK.WEB_ROPE]: { name: 'Web Rope', solid: false, transparent: true, light: 0, hardness: 0.1, color: '#F5F5F5' },
    [BLOCK.PLATFORMS_WOOD]: { name: 'Wood Platform', solid: false, transparent: true, light: 0, hardness: 0.5, color: '#DEB887' },
    [BLOCK.PLATFORMS_STONE]: { name: 'Stone Platform', solid: false, transparent: true, light: 0, hardness: 1, color: '#808080' },
    [BLOCK.PLATFORMS_METAL]: { name: 'Metal Platform', solid: false, transparent: true, light: 0, hardness: 1.5, color: '#C0C0C0' },
    [BLOCK.MUSHROOM_GRASS]: { name: 'Mushroom Grass', solid: true, transparent: false, light: 3, hardness: 1, color: '#4169E1' },
    [BLOCK.JUNGLE_SPORE]: { name: 'Jungle Spore', solid: false, transparent: true, light: 4, hardness: 0, color: '#00FF00' },
    [BLOCK.NATURE_SHRINE]: { name: 'Nature Shrine', solid: true, transparent: false, light: 8, hardness: 5, color: '#228B22' },
    [BLOCK.FIRE_BLOSSOM]: { name: 'Fire Blossom', solid: false, transparent: true, light: 6, hardness: 0, color: '#FF4500' },
    [BLOCK.MOONGLOW]: { name: 'Moonglow', solid: false, transparent: true, light: 5, hardness: 0, color: '#87CEEB' },
    [BLOCK.DAYBLOOM]: { name: 'Daybloom', solid: false, transparent: true, light: 3, hardness: 0, color: '#FFFF00' },
    [BLOCK.WATERLEAF]: { name: 'Waterleaf', solid: false, transparent: true, light: 2, hardness: 0, color: '#00CED1' },
    [BLOCK.DEATHWEED]: { name: 'Deathweed', solid: false, transparent: true, light: 1, hardness: 0, color: '#2F4F4F' },
    [BLOCK.BLINKROOT]: { name: 'Blinkroot', solid: false, transparent: true, light: 4, hardness: 0, color: '#ADFF2F' },
    [BLOCK.SHIVERTHORN]: { name: 'Shiverthorn', solid: false, transparent: true, light: 2, hardness: 0, color: '#E0FFFF' },
    [BLOCK.FIREBLOSSOM]: { name: 'Fireblossom', solid: false, transparent: true, light: 8, hardness: 0, color: '#FF6347' }
};

// ═══════════════════════════════════════════════════════════════════════
//                     Block Lookup Tables (Performance)
// ═══════════════════════════════════════════════════════════════════════

const BLOCK_MAX_ID = 256;
const BLOCK_SOLID = new Uint8Array(BLOCK_MAX_ID);
const BLOCK_TRANSPARENT = new Uint8Array(BLOCK_MAX_ID);
const BLOCK_LIQUID = new Uint8Array(BLOCK_MAX_ID);
const BLOCK_LIGHT = new Uint8Array(BLOCK_MAX_ID);
const BLOCK_HARDNESS = new Float32Array(BLOCK_MAX_ID);
const BLOCK_COLOR = new Array(BLOCK_MAX_ID);
const SUN_DECAY = new Uint8Array(BLOCK_MAX_ID);
const BLOCK_COLOR_PACKED = new Uint32Array(BLOCK_MAX_ID);
const BLOCK_WALKABLE = new Uint8Array(BLOCK_MAX_ID);

(function buildBlockTables() {
    const FALLBACK_PACKED = (240 << 16) | (15 << 8) | 0;
    for (const k in BLOCK_DATA) {
        const id = Number(k);
        if (!Number.isFinite(id) || id < 0 || id >= BLOCK_MAX_ID) continue;
        const d = BLOCK_DATA[id];
        if (!d) continue;
        BLOCK_SOLID[id] = d.solid ? 1 : 0;
        BLOCK_TRANSPARENT[id] = d.transparent ? 1 : 0;
        BLOCK_LIQUID[id] = d.liquid ? 1 : 0;
        BLOCK_LIGHT[id] = d.light || 0;
        BLOCK_HARDNESS[id] = d.hardness || 0;
        BLOCK_COLOR[id] = d.color;
        if (d.solid && !d.transparent) SUN_DECAY[id] = 3;
        else if (d.transparent && id !== BLOCK.AIR) SUN_DECAY[id] = 1;
        else SUN_DECAY[id] = 0;
        if (typeof d.color === 'string' && d.color.length === 7) {
            const r = parseInt(d.color.slice(1, 3), 16);
            const g = parseInt(d.color.slice(3, 5), 16);
            const b = parseInt(d.color.slice(5, 7), 16);
            BLOCK_COLOR_PACKED[id] = (r << 16) | (g << 8) | b;
        } else {
            BLOCK_COLOR_PACKED[id] = FALLBACK_PACKED;
        }
    }
    for (let i = 0; i < BLOCK_MAX_ID; i++) {
        BLOCK_WALKABLE[i] = BLOCK_SOLID[i] ? 0 : 1;
    }
})();

// Light LUT for darkness overlay alpha
const BLOCK_LIGHT_LUT = new Float32Array(256);
(function buildLightLUT() {
    for (let lv = 0; lv < 256; lv++) {
        const norm = lv / 15;
        const clamped = Math.max(0, Math.min(1, norm));
        BLOCK_LIGHT_LUT[lv] = clamped < 1 ? (1 - clamped) * 0.92 : 0;
    }
    BLOCK_LIGHT_LUT[0] = 0.95;
})();

// ── Exports ──
window.CONFIG = CONFIG;
window.CFG = CFG;
window.BLOCK = BLOCK;
window.BLOCK_DATA = BLOCK_DATA;
window.BLOCK_MAX_ID = BLOCK_MAX_ID;
window.BLOCK_SOLID = BLOCK_SOLID;
window.BLOCK_TRANSPARENT = BLOCK_TRANSPARENT;
window.BLOCK_LIQUID = BLOCK_LIQUID;
window.BLOCK_LIGHT = BLOCK_LIGHT;
window.BLOCK_HARDNESS = BLOCK_HARDNESS;
window.BLOCK_COLOR = BLOCK_COLOR;
window.SUN_DECAY = SUN_DECAY;
window.BLOCK_COLOR_PACKED = BLOCK_COLOR_PACKED;
window.BLOCK_WALKABLE = BLOCK_WALKABLE;
window.BLOCK_LIGHT_LUT = BLOCK_LIGHT_LUT;
window.Constants = Object.freeze({ CONFIG, BLOCK });

window.TU = window.TU || {};
Object.assign(window.TU, {
    CONFIG, BLOCK, BLOCK_DATA, BLOCK_SOLID, BLOCK_LIQUID,
    BLOCK_TRANSPARENT, BLOCK_WALKABLE, BLOCK_MAX_ID,
    BLOCK_COLOR_PACKED, SUN_DECAY
});

// Game data for The Forge Roblox game

export interface Ore {
  name: string;
  multiplier: number;
  trait?: {
    name: string;
    description: string;
    appliesTo: "Weapon" | "Armor" | "Weapon/Armor";
  };
}

export interface Weapon {
  name: string;
  world: 1 | 2 | 3;
}

export interface Armor {
  name: string;
  world: 1 | 2 | 3;
}

export interface Rune {
  name: string;
  rarity: string;
  appliesTo: "Weapon" | "Armor" | "Weapon/Armor";
  description: string;
}

// Ore data with multipliers (based on theforgecalculator.org)
export const ores: Ore[] = [
  { name: "Gargantuan", multiplier: 25.0, trait: { name: "Gargantuan Power", description: "35% chance for 50% explosion damage. 30% chance to burn for 2s dealing 20% fire damage.", appliesTo: "Weapon" } },
  { name: "Heavenite", multiplier: 20.0, trait: { name: "Angel Smite", description: "40% chance on hit to deal 25% Angel Smite damage.", appliesTo: "Weapon" } },
  { name: "Heart of The Island", multiplier: 18.5, trait: { name: "Island Vitality", description: "+30% vitality, heal 50% HP under 20% HP (2 min cooldown).", appliesTo: "Armor" } },
  { name: "Stolen Heart", multiplier: 15.4, trait: { name: "Stolen Lifesteal", description: "20% chance to gain 3% lifesteal per hit on armor.", appliesTo: "Armor" } },
  { name: "Suryafal", multiplier: 15.0 },
  { name: "Evil Eye", multiplier: 13.3 },
  { name: "Duranite", multiplier: 12.0, trait: { name: "Duranite Durability", description: "+7.5% durability on armor.", appliesTo: "Armor" } },
  { name: "Galaxite", multiplier: 11.5 },
  { name: "Etherealite", multiplier: 11.1, trait: { name: "Ethereal Health", description: "+35% health boost on armor.", appliesTo: "Armor" } },
  { name: "Iceite", multiplier: 10.5, trait: { name: "Iceite Freeze", description: "Freezes enemies for 2 seconds. 25% chance on hit. Has a cooldown of 12s.", appliesTo: "Weapon" } },
  { name: "Voidstar", multiplier: 10.0, trait: { name: "Void Strikes", description: "+33% crit chance, +15% crit damage, -15% max health.", appliesTo: "Weapon" } },
  { name: "Golem Heart", multiplier: 10.0, trait: { name: "Golem Smash", description: "40% crit chance, 15% crit damage, 25% chance to deal 25% bonus damage and slow for 3s.", appliesTo: "Weapon" } },
  { name: "Gulabite", multiplier: 9.99 },
  { name: "Galestor", multiplier: 9.5 },
  { name: "Moon Stone", multiplier: 9.5, trait: { name: "Moon Damage", description: "+20% weapon damage at night.", appliesTo: "Weapon" } },
  { name: "Cryptex", multiplier: 9.3 },
  { name: "Aqujade", multiplier: 9.0 },
  { name: "Malachite", multiplier: 8.8, trait: { name: "Malachite Poison", description: "33% chance on hit to poison enemies, dealing 10% damage over 3 seconds.", appliesTo: "Weapon" } },
  { name: "Crimsonite", multiplier: 8.5, trait: { name: "Crimson Damage", description: "Weapon-only: +20% damage boost. No armor trait.", appliesTo: "Weapon" } },
  { name: "Frogite", multiplier: 8.5, trait: { name: "Frogite Hop", description: "+10% jump height on armor.", appliesTo: "Armor" } },
  { name: "Moltenfrost", multiplier: 8.3 },
  { name: "Snowite", multiplier: 8.0, trait: { name: "Snowite Slow", description: "30% chance on hit to inflict Snow dealing 15% damage over 3 seconds.", appliesTo: "Weapon" } },
  { name: "Voidfractal", multiplier: 8.0 },
  { name: "Yeti Heart", multiplier: 7.7, trait: { name: "Yeti Crit", description: "30% crit chance, 10% crit damage, 10% attack speed.", appliesTo: "Weapon" } },
  { name: "Arcane Crystal", multiplier: 7.5 },
  { name: "Lgarite", multiplier: 7.5 },
  { name: "Mistvein", multiplier: 7.2 },
  { name: "Mosasaursit", multiplier: 7.0, trait: { name: "Mosasaur Defense", description: "Armor-only: +35% health boost, -25% movement speed. No weapon trait.", appliesTo: "Armor" } },
  { name: "Darkryte", multiplier: 6.3, trait: { name: "Shadow Dodge", description: "15% chance on taking damage to turn into a shadow and dodge the attack.", appliesTo: "Armor" } },
  { name: "Sanctis", multiplier: 6.0, trait: { name: "Sanctis Stamina", description: "18% more stamina.", appliesTo: "Armor" } },
  { name: "Demonite", multiplier: 5.5, trait: { name: "Demon's Backfire & Fire", description: "25% Backfire damage. 15% chance to burn enemies for 2s dealing 20% fire damage.", appliesTo: "Armor" } },
  { name: "Velchire", multiplier: 5.5, trait: { name: "Velchire Sprint", description: "20% extra movement speed.", appliesTo: "Armor" } },
  { name: "Prismatic Heart", multiplier: 5.5, trait: { name: "Prismatic Crit", description: "20% crit chance, 5% crit damage, 15% chance to slow for 2s (18s cooldown).", appliesTo: "Weapon" } },
  { name: "Rainbow Crystal", multiplier: 5.25 },
  { name: "Magmaite", multiplier: 5.0, trait: { name: "Magma Explosion", description: "20% chance on hit to cause an AOE explosion dealing 35% damage.", appliesTo: "Weapon" } },
  { name: "Tide Carve", multiplier: 4.7 },
  { name: "Lightite", multiplier: 4.6, trait: { name: "Speed Boost", description: "+15% movement speed on armor.", appliesTo: "Armor" } },
  { name: "Copper", multiplier: 0.3 },
  { name: "Iron", multiplier: 0.35 },
  { name: "Tin", multiplier: 0.42 },
  { name: "Silver", multiplier: 0.5 },
  { name: "Gold", multiplier: 0.65 },
  { name: "Platinum", multiplier: 0.8 },
  { name: "Stone", multiplier: 0.2 },
  { name: "Sandstone", multiplier: 0.25 },
];

// Sample weapon types (simplified - actual game has more)
export const weapons: Weapon[] = [
  { name: "Sword", world: 1 },
  { name: "Axe", world: 1 },
  { name: "Hammer", world: 1 },
  { name: "Greatsword", world: 2 },
  { name: "Battleaxe", world: 2 },
  { name: "Warhammer", world: 2 },
  { name: "Blade", world: 3 },
  { name: "Cleaver", world: 3 },
];

// Sample armor types (simplified - actual game has more)
export const armors: Armor[] = [
  { name: "Helmet", world: 1 },
  { name: "Chestplate", world: 1 },
  { name: "Leggings", world: 1 },
  { name: "Boots", world: 1 },
  { name: "Great Helmet", world: 2 },
  { name: "Great Chestplate", world: 2 },
  { name: "Great Leggings", world: 2 },
  { name: "Great Boots", world: 2 },
  { name: "Peak Helmet", world: 3 },
  { name: "Peak Chestplate", world: 3 },
  { name: "Peak Leggings", world: 3 },
  { name: "Peak Boots", world: 3 },
];

// Rune data
export const runes: Rune[] = [
  { name: "Blast Chip", rarity: "Rare", appliesTo: "Weapon", description: "Explosion: Cause an explosion at location of victim, dealing 20-40% of weapon damage as AOE damage, 8-20% chance on hit." },
  { name: "Briar Notch", rarity: "Rare", appliesTo: "Armor", description: "Thorns: Reflect 2-10% physical damage taken. Maximum damage given limits at 5% max health of user. 0.05 seconds cooldown." },
  { name: "Chill Dust", rarity: "Rare", appliesTo: "Weapon", description: "Snow: Slows enemy movement and attack speed by ?% for ? seconds. ?% chance on hit." },
  { name: "Drain Edge", rarity: "Rare", appliesTo: "Weapon", description: "Heal: Heal 5-13% of physical damage dealt on-hit. Maximum healing done limits at 5% max health of user." },
  { name: "Flame Spark", rarity: "Rare", appliesTo: "Weapon", description: "Burn: Deals 5-10% of weapon damage as fire per second for 1-2 seconds. 15-25% chance on hit." },
  { name: "Frost Speck", rarity: "Rare", appliesTo: "Weapon", description: "Ice: Freezes enemies for 1-2 seconds with a 10-20% chance on hit. Has a cooldown of 15-20 seconds." },
  { name: "Venom Crumb", rarity: "Rare", appliesTo: "Weapon", description: "Poison: Deals 4-7% of weapon damage as poison per second for 3-6 seconds, 25-35% chance on hit." },
  { name: "Ward Patch", rarity: "Rare", appliesTo: "Armor", description: "Shield: Reduces incoming damage by 6-14% with a 5-15% chance per hit." },
];

// Calculate total multiplier from ore selection
export function calculateMultiplier(oreCounts: Map<string, number>): number {
  let totalMultiplier = 0;
  let totalCount = 0;

  oreCounts.forEach((count, oreName) => {
    const ore = ores.find((o) => o.name === oreName);
    if (ore) {
      totalMultiplier += ore.multiplier * count;
      totalCount += count;
    }
  });

  return totalCount > 0 ? totalMultiplier / totalCount : 0;
}

// Calculate composition percentages
export function calculateComposition(oreCounts: Map<string, number>): Array<{ ore: string; percentage: number; count: number }> {
  const total = Array.from(oreCounts.values()).reduce((sum, count) => sum + count, 0);
  if (total === 0) return [];

  const composition: Array<{ ore: string; percentage: number; count: number }> = [];
  oreCounts.forEach((count, oreName) => {
    composition.push({
      ore: oreName,
      percentage: (count / total) * 100,
      count,
    });
  });

  return composition.sort((a, b) => b.percentage - a.percentage);
}

// Get active traits (traits activate at >=10% share)
export function getActiveTraits(composition: Array<{ ore: string; percentage: number; count: number }>): Array<{ ore: string; trait: string; description: string }> {
  const activeTraits: Array<{ ore: string; trait: string; description: string }> = [];

  composition.forEach((comp) => {
    if (comp.percentage >= 10) {
      const ore = ores.find((o) => o.name === comp.ore);
      if (ore?.trait) {
        activeTraits.push({
          ore: comp.ore,
          trait: ore.trait.name,
          description: ore.trait.description,
        });
      }
    }
  });

  return activeTraits;
}

// Calculate probabilities for weapons/armors (simplified - actual game has complex probability tables)
export function calculateProbabilities(
  oreCounts: Map<string, number>,
  mode: "Weapon" | "Armor",
  world: 1 | 2 | 3 = 3
): Array<{ name: string; probability: number }> {
  const totalMultiplier = calculateMultiplier(oreCounts);
  const items = mode === "Weapon" ? weapons : armors;
  const filteredItems = items.filter((item) => item.world === world);

  // Simplified probability calculation based on multiplier
  // In the actual game, this is much more complex with specific probability tables
  const probabilities = filteredItems.map((item) => {
    // Base probability with multiplier influence
    const baseProb = 100 / filteredItems.length;
    const multiplierInfluence = Math.min(totalMultiplier / 20, 1); // Cap influence
    const probability = baseProb * (1 + multiplierInfluence * 0.5);

    return {
      name: item.name,
      probability: Math.min(probability, 100),
    };
  });

  // Normalize probabilities to sum to 100%
  const sum = probabilities.reduce((s, p) => s + p.probability, 0);
  return probabilities.map((p) => ({
    name: p.name,
    probability: (p.probability / sum) * 100,
  })).sort((a, b) => b.probability - a.probability);
}

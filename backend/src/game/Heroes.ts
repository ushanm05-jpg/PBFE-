import { HeroAbility } from '../types/game';
import { v4 as uuidv4 } from 'uuid';

export interface HeroData {
  id: string;
  name: string;
  title: string;
  type: 'Tank' | 'Mage' | 'Assassin' | 'Marksman' | 'Support' | 'Fighter';
  health: number;
  mana: number;
  attackDamage: number;
  armor: number;
  magicResist: number;
  attackSpeed: number;
  abilities: {
    q: Omit<HeroAbility, 'id' | 'level' | 'maxLevel' | 'currentCooldown'>;
    w: Omit<HeroAbility, 'id' | 'level' | 'maxLevel' | 'currentCooldown'>;
    e: Omit<HeroAbility, 'id' | 'level' | 'maxLevel' | 'currentCooldown'>;
    r: Omit<HeroAbility, 'id' | 'level' | 'maxLevel' | 'currentCooldown'>;
  };
  description: string;
}

export const HEROES: Record<string, HeroData> = {
  // TANKS
  warrior: {
    id: 'warrior',
    name: 'Arthus',
    title: 'Knight of Valor',
    type: 'Tank',
    health: 850,
    mana: 250,
    attackDamage: 75,
    armor: 45,
    magicResist: 25,
    attackSpeed: 0.7,
    abilities: {
      q: {
        name: 'Slash',
        cooldown: 8,
        manaCost: 0,
        damage: 80,
        range: 5
      },
      w: {
        name: 'Shield Bash',
        cooldown: 12,
        manaCost: 50,
        damage: 60,
        range: 3
      },
      e: {
        name: 'Charge',
        cooldown: 15,
        manaCost: 60,
        damage: 100,
        range: 10
      },
      r: {
        name: 'Whirlwind',
        cooldown: 90,
        manaCost: 100,
        damage: 200,
        range: 8
      }
    },
    description: 'A tanky warrior with high survivability and crowd control'
  },

  paladin: {
    id: 'paladin',
    name: 'Garen',
    title: 'Holy Protector',
    type: 'Tank',
    health: 900,
    mana: 300,
    attackDamage: 70,
    armor: 50,
    magicResist: 35,
    attackSpeed: 0.65,
    abilities: {
      q: {
        name: 'Divine Strike',
        cooldown: 9,
        manaCost: 40,
        damage: 90,
        range: 4
      },
      w: {
        name: 'Holy Shield',
        cooldown: 14,
        manaCost: 70,
        damage: 0,
        range: 0
      },
      e: {
        name: 'Consecration',
        cooldown: 16,
        manaCost: 80,
        damage: 120,
        range: 7
      },
      r: {
        name: 'Divine Intervention',
        cooldown: 120,
        manaCost: 150,
        damage: 0,
        range: 15
      }
    },
    description: 'A defensive tank with healing and protective abilities'
  },

  // MAGES
  mage: {
    id: 'mage',
    name: 'Merlin',
    title: 'Arcane Master',
    type: 'Mage',
    health: 500,
    mana: 400,
    attackDamage: 60,
    armor: 20,
    magicResist: 25,
    attackSpeed: 0.6,
    abilities: {
      q: {
        name: 'Fireball',
        cooldown: 6,
        manaCost: 80,
        damage: 130,
        range: 12
      },
      w: {
        name: 'Frost Nova',
        cooldown: 10,
        manaCost: 70,
        damage: 100,
        range: 10
      },
      e: {
        name: 'Teleport',
        cooldown: 20,
        manaCost: 60,
        damage: 0,
        range: 15
      },
      r: {
        name: 'Meteor Storm',
        cooldown: 110,
        manaCost: 150,
        damage: 350,
        range: 15
      }
    },
    description: 'A burst damage mage with area control and mobility'
  },

  elementalist: {
    id: 'elementalist',
    name: 'Storm',
    title: 'Master of Elements',
    type: 'Mage',
    health: 520,
    mana: 420,
    attackDamage: 55,
    armor: 18,
    magicResist: 30,
    attackSpeed: 0.55,
    abilities: {
      q: {
        name: 'Lightning Bolt',
        cooldown: 7,
        manaCost: 75,
        damage: 120,
        range: 13
      },
      w: {
        name: 'Earthquake',
        cooldown: 11,
        manaCost: 85,
        damage: 110,
        range: 9
      },
      e: {
        name: 'Chain Lightning',
        cooldown: 9,
        manaCost: 65,
        damage: 90,
        range: 11
      },
      r: {
        name: 'Cataclysm',
        cooldown: 115,
        manaCost: 160,
        damage: 380,
        range: 14
      }
    },
    description: 'Control-focused mage with area damage and crowd effects'
  },

  // ASSASSINS
  assassin: {
    id: 'assassin',
    name: 'Shadow',
    title: 'Silent Killer',
    type: 'Assassin',
    health: 550,
    mana: 280,
    attackDamage: 140,
    armor: 22,
    magicResist: 20,
    attackSpeed: 0.9,
    abilities: {
      q: {
        name: 'Quick Strike',
        cooldown: 5,
        manaCost: 40,
        damage: 110,
        range: 4
      },
      w: {
        name: 'Shadow Clone',
        cooldown: 12,
        manaCost: 80,
        damage: 0,
        range: 8
      },
      e: {
        name: 'Backstab',
        cooldown: 10,
        manaCost: 60,
        damage: 180,
        range: 3
      },
      r: {
        name: 'Death Mark',
        cooldown: 130,
        manaCost: 120,
        damage: 450,
        range: 6
      }
    },
    description: 'High burst damage assassin with mobility and stealth mechanics'
  },

  ninja: {
    id: 'ninja',
    name: 'Kagura',
    title: 'Mystic Dancer',
    type: 'Assassin',
    health: 560,
    mana: 300,
    attackDamage: 135,
    armor: 20,
    magicResist: 25,
    attackSpeed: 0.95,
    abilities: {
      q: {
        name: 'Kunai Throw',
        cooldown: 5,
        manaCost: 35,
        damage: 105,
        range: 9
      },
      w: {
        name: 'Smoke Bomb',
        cooldown: 13,
        manaCost: 75,
        damage: 0,
        range: 0
      },
      e: {
        name: 'Spinning Blades',
        cooldown: 8,
        manaCost: 55,
        damage: 140,
        range: 6
      },
      r: {
        name: 'Shadow Assault',
        cooldown: 125,
        manaCost: 130,
        damage: 420,
        range: 7
      }
    },
    description: 'Agile assassin with crowd control and evasion'
  },

  // MARKSMEN
  marksman: {
    id: 'marksman',
    name: 'Hou Yi',
    title: 'Divine Archer',
    type: 'Marksman',
    health: 600,
    mana: 260,
    attackDamage: 125,
    armor: 25,
    magicResist: 20,
    attackSpeed: 1.0,
    abilities: {
      q: {
        name: 'Power Shot',
        cooldown: 5,
        manaCost: 30,
        damage: 120,
        range: 15
      },
      w: {
        name: 'Multi-Shot',
        cooldown: 8,
        manaCost: 50,
        damage: 90,
        range: 12
      },
      e: {
        name: 'Dash',
        cooldown: 15,
        manaCost: 40,
        damage: 0,
        range: 8
      },
      r: {
        name: 'Barrage',
        cooldown: 120,
        manaCost: 140,
        damage: 280,
        range: 18
      }
    },
    description: 'Consistent ranged damage dealer with mobility'
  },

  hunter: {
    id: 'hunter',
    name: 'Vayne',
    title: 'Night Hunter',
    type: 'Marksman',
    health: 580,
    mana: 240,
    attackDamage: 130,
    armor: 22,
    magicResist: 18,
    attackSpeed: 1.05,
    abilities: {
      q: {
        name: 'Piercing Arrow',
        cooldown: 5,
        manaCost: 25,
        damage: 125,
        range: 14
      },
      w: {
        name: 'Triple Shot',
        cooldown: 9,
        manaCost: 45,
        damage: 95,
        range: 13
      },
      e: {
        name: 'Tumble',
        cooldown: 14,
        manaCost: 35,
        damage: 0,
        range: 7
      },
      r: {
        name: 'Final Stand',
        cooldown: 115,
        manaCost: 135,
        damage: 300,
        range: 16
      }
    },
    description: 'Precision marksman with high attack speed'
  },

  // SUPPORTS
  support: {
    id: 'support',
    name: 'Janna',
    title: 'Windspeaker',
    type: 'Support',
    health: 650,
    mana: 380,
    attackDamage: 65,
    armor: 28,
    magicResist: 30,
    attackSpeed: 0.7,
    abilities: {
      q: {
        name: 'Heal',
        cooldown: 8,
        manaCost: 70,
        damage: 0,
        range: 10
      },
      w: {
        name: 'Shield',
        cooldown: 10,
        manaCost: 60,
        damage: 0,
        range: 10
      },
      e: {
        name: 'Stun',
        cooldown: 12,
        manaCost: 80,
        damage: 50,
        range: 8
      },
      r: {
        name: 'Resurrection',
        cooldown: 180,
        manaCost: 200,
        damage: 0,
        range: 5
      }
    },
    description: 'Support hero with healing and protective abilities'
  },

  healer: {
    id: 'healer',
    name: 'Lux',
    title: 'Guardian Angel',
    type: 'Support',
    health: 620,
    mana: 400,
    attackDamage: 60,
    armor: 30,
    magicResist: 35,
    attackSpeed: 0.65,
    abilities: {
      q: {
        name: 'Celestial Touch',
        cooldown: 7,
        manaCost: 65,
        damage: 0,
        range: 11
      },
      w: {
        name: 'Divine Blessing',
        cooldown: 9,
        manaCost: 55,
        damage: 0,
        range: 9
      },
      e: {
        name: 'Light Prison',
        cooldown: 11,
        manaCost: 75,
        damage: 40,
        range: 9
      },
      r: {
        name: 'Holy Light',
        cooldown: 170,
        manaCost: 180,
        damage: 0,
        range: 20
      }
    },
    description: 'Utility support with area healing and buffs'
  },

  // FIGHTERS
  fighter: {
    id: 'fighter',
    name: 'Darius',
    title: 'Noxian Force',
    type: 'Fighter',
    health: 720,
    mana: 280,
    attackDamage: 115,
    armor: 38,
    magicResist: 28,
    attackSpeed: 0.8,
    abilities: {
      q: {
        name: 'Decimate',
        cooldown: 9,
        manaCost: 50,
        damage: 115,
        range: 6
      },
      w: {
        name: 'Crippling Strike',
        cooldown: 11,
        manaCost: 55,
        damage: 95,
        range: 4
      },
      e: {
        name: 'Apprehend',
        cooldown: 14,
        manaCost: 65,
        damage: 0,
        range: 7
      },
      r: {
        name: 'Noxian Guillotine',
        cooldown: 100,
        manaCost: 110,
        damage: 380,
        range: 5
      }
    },
    description: 'Bruiser fighter with high damage and tankiness'
  },

  berserker: {
    id: 'berserker',
    name: 'Tryndamere',
    title: 'Barbarian King',
    type: 'Fighter',
    health: 740,
    mana: 260,
    attackDamage: 120,
    armor: 35,
    magicResist: 25,
    attackSpeed: 0.85,
    abilities: {
      q: {
        name: 'Bloodthirst',
        cooldown: 8,
        manaCost: 45,
        damage: 110,
        range: 5
      },
      w: {
        name: 'Mocking Shout',
        cooldown: 13,
        manaCost: 60,
        damage: 0,
        range: 8
      },
      e: {
        name: 'Spinning Slash',
        cooldown: 10,
        manaCost: 50,
        damage: 100,
        range: 6
      },
      r: {
        name: 'Undying Rage',
        cooldown: 105,
        manaCost: 120,
        damage: 0,
        range: 0
      }
    },
    description: 'Aggressive fighter with scaling damage and survivability'
  }
};

export function createHeroAbility(ability: Omit<HeroAbility, 'id' | 'level' | 'maxLevel' | 'currentCooldown'>): HeroAbility {
  return {
    ...ability,
    id: uuidv4(),
    level: 1,
    maxLevel: 5,
    currentCooldown: 0
  };
}

export function getHeroList() {
  return Object.values(HEROES).map(hero => ({
    id: hero.id,
    name: hero.name,
    title: hero.title,
    type: hero.type,
    health: hero.health,
    attackDamage: hero.attackDamage,
    description: hero.description
  }));
}

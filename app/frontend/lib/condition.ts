import { ValidFor } from "pathofexile-dat-schema";
import { createMutable } from "solid-js/store";
import { itemIndex } from "./items";

export enum ConditionType {
  VALUE = "value",
  LIST = "list",
  BOOL = "bool",
}

interface Condition<T> {
  type: ConditionType;
  key: ConditionKey;
  value: T;
  operator?: Operator;
  serialize(): string;
  validFor?: ValidFor;
}

interface ValueCondition<T> extends Condition<T> {
  type: ConditionType.VALUE;
  operator: Operator;
  value: T;
}

interface ListCondition<T> extends Condition<T[]> {
  type: ConditionType.LIST;
  value: T[];
}

interface BoolCondition extends Condition<boolean> {
  type: ConditionType.BOOL;
  value: boolean;
}

export enum Operator {
  NONE = "",
  EXACT = "==",
  EQ = "=",
  NEQ = "!",
  NEQ2 = "!=",
  LT = "<",
  LTE = "<=",
  GT = ">",
  GTE = ">=",
}

export enum Rarity {
  NORMAL = "Normal",
  MAGIC = "Magic",
  RARE = "Rare",
  UNIQUE = "Unique",
}

export enum Influence {
  elder = "Elder",
  shaper = "Shaper",
  crusader = "Crusader",
  redeemer = "Redeemer",
  hunter = "Hunter",
  warlord = "Warlord",
  none = "None",
}

export enum ConditionKey {
  BASE_TYPE = "baseType",
  RAW_BASE_TYPE = "rawBaseType",
  HEIGHT = "height",
  WIDTH = "width",
  ITEM_LEVEL = "itemLevel",
  QUALITY = "quality",
  GEM_LEVEL = "gemLevel",
  MAP_TIER = "mapTier",
  WAYSTONE_TIER = "waystoneTier",
  CORRUPTED_MODS = "corruptedMods",
  AREA_LEVEL = "areaLevel",
  DROP_LEVEL = "dropLevel",
  STACK_SIZE = "stackSize",
  SEARING_EXARCH_IMPLICIT = "hasSearingExarchImplicit",
  EATER_IMPLICIT = "hasEaterOfWorldsImplicit",
  BASE_DEFENCE_PERCENTILE = "baseDefencePercentile",
  BASE_ARMOUR = "baseArmour",
  BASE_EVASION = "baseEvasion",
  BASE_ENERGY_SHIELD = "baseEnergyShield",
  BASE_WARD = "baseWard",
  LINKED_SOCKETS = "linkedSockets",
  SOCKETS = "sockets",
  SOCKET_GROUP = "socketGroup",
  CLASSES = "classes",
  ENCHANTMENT_PASSIVE_NUM = "enchantmentPassiveNum",
  ENCHANTMENT_PASSIVE_NODE = "enchantmentPassiveNode",
  RARITY = "rarity",
  INFLUENCE = "hasInfluence",
  EXPLICIT_MOD = "hasExplicitMod",
  ENCHANTMENT = "hasEnchantment",
  ARCHNEMESIS_MOD = "archnemesisMod",
  TRANSFIGURED_GEM = "transfiguredGem",
  ELDER_MAP = "elderMap",
  SHAPED_MAP = "shapedMap",
  BLIGHTED_MAP = "blightedMap",
  UBER_BLIGHTED_MAP = "uberBlightedMap",
  HAS_IMPLICIT_MOD = "hasImplicitMod",
  IDENTIFIED = "identified",
  SCOURGED = "scourged",
  FRACTURED = "fracturedItem",
  MIRRORED = "mirrored",
  CORRUPTED = "corrupted",
  ANY_ENCHANTMENT = "anyEnchantment",
  SYNTHESISED = "synthesisedItem",
  REPLICA = "replica",
  CRUCIBLE_TREE = "hasCruciblePassiveTree",
  ALTERNATE_QUALITY = "alternateQuality",
  ALWAYS_SHOW = "alwaysShow",
  ELDER_ITEM = "elderItem",
  FOULBORN = "foulborn",
  HAS_VAAL_UNIQUE_MOD = "hasVaalUniqueMod",
  IS_VAAL_UNIQUE = "isVaalUnique",
  MEMORY_STRANDS = "memoryStrands",
  SHAPER_ITEM = "shaperItem",
  TWICE_CORRUPTED = "twiceCorrupted",
  UNIDENTIFIED_ITEM_TIER = "unidentifiedItemTier",
  ZANA_MEMORY = "zanaMemory",
  EXCEPTIONAL = "exceptional",
  FATED = "fated",
  IMBUED = "imbued",
  MIRAGE_MAP = "mirageMap",
  VESTIGIAL = "vestigial",
  RAW = "raw",
  UNIQUE_TIERS = "uniqueTiers",
  MISSING_UNIQUES = "missingUniques",
}

export enum ConditionGroup {
  UNUSED = "Unused",
  GENERAL = "General",
  GEAR = "Gear",
  GEMS = "Gems",
  MAPS = "Maps",
  ARMOUR = "Armour",
  SOCKETS = "Sockets",
  MODS = "Mods",
  CLUSTERS = "Clusters",
  UNIQUES = "Uniques",
}

export const conditionGroupColors = {
  [ConditionGroup.GENERAL]: "text-blue-500",
  [ConditionGroup.GEAR]: "text-green-500",
  [ConditionGroup.GEMS]: "text-yellow-500",
  [ConditionGroup.MAPS]: "text-purple-500",
  [ConditionGroup.ARMOUR]: "text-red-500",
  [ConditionGroup.SOCKETS]: "text-pink-500",
  [ConditionGroup.MODS]: "text-orange-500",
  [ConditionGroup.CLUSTERS]: "text-teal-500",
  [ConditionGroup.UNIQUES]: "text-amber-500",
} as const;

export enum ConditionInputType {
  SLIDER = "slider",
  SELECT = "select",
  TEXT = "text",
  TEXT_LIST = "text-list",
  CHECKBOX = "checkbox",
  SOCKET = "socket",
  CATEGORIES = "categories",
}

type BaseConditionValue = {
  label: string;
  description: string;
  group: ConditionGroup;
  validFor?: ValidFor;
};

export interface ConditionData {
  [ConditionKey.BASE_TYPE]: string[];
  [ConditionKey.RAW_BASE_TYPE]: string[];
  [ConditionKey.HEIGHT]: number;
  [ConditionKey.WIDTH]: number;
  [ConditionKey.ITEM_LEVEL]: number;
  [ConditionKey.QUALITY]: number;
  [ConditionKey.GEM_LEVEL]: number;
  [ConditionKey.MAP_TIER]: number;
  [ConditionKey.WAYSTONE_TIER]: number;
  [ConditionKey.CORRUPTED_MODS]: number;
  [ConditionKey.AREA_LEVEL]: number;
  [ConditionKey.DROP_LEVEL]: number;
  [ConditionKey.STACK_SIZE]: number;
  [ConditionKey.SEARING_EXARCH_IMPLICIT]: number;
  [ConditionKey.EATER_IMPLICIT]: number;
  [ConditionKey.BASE_DEFENCE_PERCENTILE]: number;
  [ConditionKey.BASE_ARMOUR]: number;
  [ConditionKey.BASE_EVASION]: number;
  [ConditionKey.BASE_ENERGY_SHIELD]: number;
  [ConditionKey.BASE_WARD]: number;
  [ConditionKey.LINKED_SOCKETS]: number;
  [ConditionKey.SOCKETS]: string;
  [ConditionKey.SOCKET_GROUP]: string;
  [ConditionKey.CLASSES]: string[];
  [ConditionKey.ENCHANTMENT_PASSIVE_NUM]: number;
  [ConditionKey.ENCHANTMENT_PASSIVE_NODE]: string[];
  [ConditionKey.RARITY]: Rarity[];
  [ConditionKey.INFLUENCE]: Influence[];
  [ConditionKey.EXPLICIT_MOD]: string[];
  [ConditionKey.ENCHANTMENT]: string[];
  [ConditionKey.ARCHNEMESIS_MOD]: string[];
  [ConditionKey.TRANSFIGURED_GEM]: boolean;
  [ConditionKey.ELDER_MAP]: boolean;
  [ConditionKey.SHAPED_MAP]: boolean;
  [ConditionKey.BLIGHTED_MAP]: boolean;
  [ConditionKey.UBER_BLIGHTED_MAP]: boolean;
  [ConditionKey.HAS_IMPLICIT_MOD]: boolean;
  [ConditionKey.IDENTIFIED]: boolean;
  [ConditionKey.SCOURGED]: boolean;
  [ConditionKey.FRACTURED]: boolean;
  [ConditionKey.MIRRORED]: boolean;
  [ConditionKey.CORRUPTED]: boolean;
  [ConditionKey.ANY_ENCHANTMENT]: boolean;
  [ConditionKey.SYNTHESISED]: boolean;
  [ConditionKey.REPLICA]: boolean;
  [ConditionKey.CRUCIBLE_TREE]: boolean;
  [ConditionKey.ALTERNATE_QUALITY]: boolean;
  [ConditionKey.ALWAYS_SHOW]: boolean;
  [ConditionKey.ELDER_ITEM]: boolean;
  [ConditionKey.FOULBORN]: boolean;
  [ConditionKey.HAS_VAAL_UNIQUE_MOD]: boolean;
  [ConditionKey.IS_VAAL_UNIQUE]: boolean;
  [ConditionKey.MEMORY_STRANDS]: number;
  [ConditionKey.SHAPER_ITEM]: boolean;
  [ConditionKey.TWICE_CORRUPTED]: boolean;
  [ConditionKey.UNIDENTIFIED_ITEM_TIER]: number;
  [ConditionKey.ZANA_MEMORY]: boolean;
  [ConditionKey.EXCEPTIONAL]: boolean;
  [ConditionKey.FATED]: boolean;
  [ConditionKey.IMBUED]: boolean;
  [ConditionKey.MIRAGE_MAP]: boolean;
  [ConditionKey.VESTIGIAL]: boolean;
  [ConditionKey.RAW]: string;
  [ConditionKey.UNIQUE_TIERS]: string[];
  [ConditionKey.MISSING_UNIQUES]: string[];
}

type ConditionValues<K extends ConditionKey> = BaseConditionValue & {
  type: ConditionInputType;
  defaultValue: ConditionData[K];
  min?: number;
  max?: number;
  options?: string[];
};

type AllConditionTypes = {
  [key in ConditionKey]: ConditionValues<key>;
};

export const conditionTypes: AllConditionTypes = {
  [ConditionKey.BASE_TYPE]: {
    label: "Bases",
    description: "A list of item bases",
    group: ConditionGroup.UNUSED,
    type: ConditionInputType.TEXT_LIST,
    defaultValue: [],
  },
  [ConditionKey.RAW_BASE_TYPE]: {
    label: "Bases (Substring)",
    description: "Raw base type substring match from imported filters",
    group: ConditionGroup.UNUSED,
    type: ConditionInputType.TEXT_LIST,
    defaultValue: [],
  },
  [ConditionKey.HEIGHT]: {
    label: "Height",
    description: "The height of the item in inventory slots",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 4,
  },
  [ConditionKey.WIDTH]: {
    label: "Width",
    description: "The width of the item in inventory slots",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 4,
  },
  [ConditionKey.ITEM_LEVEL]: {
    label: "Item Level",
    description: "The item level of the item (hold alt to see in game)",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 100,
  },
  [ConditionKey.QUALITY]: {
    label: "Quality",
    description: "The quality of the item (gear, flasks, etc)",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 100,
  },
  [ConditionKey.CLASSES]: {
    label: "Class",
    description: "The internal class of the item",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.TEXT_LIST,
    defaultValue: [],
    options: itemIndex.classes,
  },
  [ConditionKey.RARITY]: {
    label: "Rarity",
    description: "Normal, Magic, Rare and Unique",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.TEXT_LIST,
    defaultValue: [],
    options: Object.values(Rarity),
  },
  [ConditionKey.IDENTIFIED]: {
    label: "Identified",
    description: "Whether the item is identified",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
  },
  [ConditionKey.CORRUPTED]: {
    label: "Corrupted",
    description: "Whether the item is corrupted",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
  },
  [ConditionKey.STACK_SIZE]: {
    label: "Stack Size",
    description: "The number of items in the stack",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 50000,
  },
  [ConditionKey.GEM_LEVEL]: {
    label: "Gem Level",
    description: "The level of the gem",
    group: ConditionGroup.GEMS,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 21,
  },
  [ConditionKey.MAP_TIER]: {
    label: "Map Tier",
    description: "The tier of the map",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 17,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.WAYSTONE_TIER]: {
    label: "Map Tier",
    description: "The tier of the waystone",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 16,
    validFor: ValidFor.PoE2,
  },
  [ConditionKey.DROP_LEVEL]: {
    label: "Drop Level",
    description: "The level the item starts dropping at",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 100,
  },
  [ConditionKey.AREA_LEVEL]: {
    label: "Area Level",
    description: "The level of the area the item is dropped in",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 100,
  },
  [ConditionKey.ELDER_MAP]: {
    label: "Elder Map",
    description: "Whether the item is an elder map",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.SHAPED_MAP]: {
    label: "Shaped Map",
    description: "Whether the item is a shaped map",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.BLIGHTED_MAP]: {
    label: "Blighted Map",
    description: "Whether the item is a blighted map",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.UBER_BLIGHTED_MAP]: {
    label: "Uber Blighted Map",
    description: "Whether the item is an uber blighted map",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.BASE_DEFENCE_PERCENTILE]: {
    label: "Defence Percentile",
    description: "The item's defence percentile",
    group: ConditionGroup.ARMOUR,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 100,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.BASE_ARMOUR]: {
    label: "Armour",
    description: "The item's armour",
    group: ConditionGroup.ARMOUR,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 5000,
  },
  [ConditionKey.BASE_EVASION]: {
    label: "Evasion",
    description: "The item's evasion",
    group: ConditionGroup.ARMOUR,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 5000,
  },
  [ConditionKey.BASE_ENERGY_SHIELD]: {
    label: "Energy Shield",
    description: "The item's energy shield",
    group: ConditionGroup.ARMOUR,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 5000,
  },
  [ConditionKey.BASE_WARD]: {
    label: "Ward",
    description: "The item's ward",
    group: ConditionGroup.ARMOUR,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 5000,
  },
  [ConditionKey.INFLUENCE]: {
    label: "Influence",
    description: "The influences the item has (Shaper, Elder, Crusader, etc)",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.TEXT_LIST,
    defaultValue: [],
    options: Object.values(Influence),
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.SEARING_EXARCH_IMPLICIT]: {
    label: "Searing Exarch Implicits",
    description:
      "The tier of the Searing Exarch implicit (1 Lesser to 6 Perfect)",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 6,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.EATER_IMPLICIT]: {
    label: "Eater of Worlds Implicits",
    description:
      "The tier of the Eater of Worlds implicit (1 Lesser to 6 Perfect)",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 6,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.LINKED_SOCKETS]: {
    label: "Linked Sockets",
    description: "The amount of linked sockets the item has",
    group: ConditionGroup.SOCKETS,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 6,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.SOCKETS]: {
    label: "Sockets",
    description: "Filter by number and/or colours of sockets",
    group: ConditionGroup.SOCKETS,
    type: ConditionInputType.SOCKET,
    defaultValue: "1",
    min: 0,
    max: 6,
  },
  [ConditionKey.SOCKET_GROUP]: {
    label: "Socket Group",
    description: "Filter by groups of linked sockets",
    group: ConditionGroup.SOCKETS,
    type: ConditionInputType.SOCKET,
    defaultValue: "1",
    min: 1,
    max: 6,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.EXPLICIT_MOD]: {
    label: "Explicit Mods",
    description:
      "A list of explicit mods the item has (e.g. Tyrannical, Flaring, Tempered)",
    group: ConditionGroup.MODS,
    type: ConditionInputType.SELECT,
    defaultValue: [],
  },
  [ConditionKey.HAS_IMPLICIT_MOD]: {
    label: "Has Implicit Mod",
    description: "Whether the item has an implicit mod",
    group: ConditionGroup.MODS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
  },
  [ConditionKey.ENCHANTMENT]: {
    label: "Enchantments",
    description:
      'A list of enchantments the item has (e.g. "Enchantment Bane Damage 2")',
    group: ConditionGroup.MODS,
    type: ConditionInputType.SELECT,
    defaultValue: [],
  },
  [ConditionKey.ANY_ENCHANTMENT]: {
    label: "Enchanted",
    description: "Whether the item has any enchantments",
    group: ConditionGroup.MODS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
  },
  [ConditionKey.SYNTHESISED]: {
    label: "Synthesised",
    description: "Whether the item is synthesised",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.REPLICA]: {
    label: "Replica",
    description: "Whether the item is a replica unique",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.MIRRORED]: {
    label: "Mirrored",
    description: "Whether the item is mirrored",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
  },
  [ConditionKey.FRACTURED]: {
    label: "Fractured",
    description: "Whether the item is fractured",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
  },
  [ConditionKey.SCOURGED]: {
    label: "Scourged",
    description: "Whether the item is scourged",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.CRUCIBLE_TREE]: {
    label: "Crucible Tree",
    description: "Whether the item has a Crucible Tree",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.ARCHNEMESIS_MOD]: {
    label: "Archnemesis Mods",
    description: "A list of Archnemesis mods the item has (e.g. 'Toxic')",
    group: ConditionGroup.UNUSED,
    type: ConditionInputType.TEXT_LIST,
    defaultValue: [],
    options: [],
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.TRANSFIGURED_GEM]: {
    label: "Transfigured Gem",
    description:
      "Whether the item is a transfigured gem (imported gem names are kept)",
    group: ConditionGroup.GEMS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.CORRUPTED_MODS]: {
    label: "Corrupted Mods",
    description: "The amount of corrupted mods the item has",
    group: ConditionGroup.MODS,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 10,
  },
  [ConditionKey.ENCHANTMENT_PASSIVE_NODE]: {
    label: "Enchantment Passive Nodes",
    description: `A list of Enchantment Passive Nodes the item has (e.g. "Damage over Time")`,
    group: ConditionGroup.CLUSTERS,
    type: ConditionInputType.TEXT_LIST,
    defaultValue: [],
    options: [],
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.ENCHANTMENT_PASSIVE_NUM]: {
    label: "Enchantment Passive Count",
    description:
      "The amount of Enchantment Passive Nodes the item has (e.g. 12 passive cluster)",
    group: ConditionGroup.CLUSTERS,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 12,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.ALTERNATE_QUALITY]: {
    label: "Alternate Quality",
    description: "Whether the item has Alternate Quality",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.ALWAYS_SHOW]: {
    label: "Always Show",
    description: "Whether the item is always shown",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE2,
  },
  [ConditionKey.ELDER_ITEM]: {
    label: "Elder Item",
    description: "Whether the item is an Elder item",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.FOULBORN]: {
    label: "Foulborn",
    description: "Whether the item is Foulborn",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.HAS_VAAL_UNIQUE_MOD]: {
    label: "Has Vaal Unique Mod",
    description: "Whether the item has a Vaal Unique Mod",
    group: ConditionGroup.MODS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE2,
  },
  [ConditionKey.IS_VAAL_UNIQUE]: {
    label: "Is Vaal Unique",
    description: "Whether the item is a Vaal Unique",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE2,
  },
  [ConditionKey.MEMORY_STRANDS]: {
    label: "Memory Strands",
    description: "The amount of Memory Strands the item has",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.SLIDER,
    defaultValue: 0,
    min: 0,
    max: 100,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.SHAPER_ITEM]: {
    label: "Shaper Item",
    description: "Whether the item is a Shaper item",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.TWICE_CORRUPTED]: {
    label: "Twice Corrupted",
    description: "Whether the item is Twice Corrupted",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
  },
  [ConditionKey.UNIDENTIFIED_ITEM_TIER]: {
    label: "Unidentified Item Tier",
    description: "The tier of the unidentified item",
    group: ConditionGroup.GENERAL,
    type: ConditionInputType.SLIDER,
    defaultValue: 1,
    min: 1,
    max: 5,
  },
  [ConditionKey.ZANA_MEMORY]: {
    label: "Zana Memory",
    description: "Whether the item is a Zana Memory",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.EXCEPTIONAL]: {
    label: "Exceptional",
    description: "Whether the item is an Exceptional gem",
    group: ConditionGroup.GEMS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.FATED]: {
    label: "Fated",
    description: "Whether the item is Fated",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.IMBUED]: {
    label: "Imbued",
    description: "Whether the item is an imbued gem",
    group: ConditionGroup.GEMS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.MIRAGE_MAP]: {
    label: "Mirage Map",
    description: "Whether the item is a Mirage Map",
    group: ConditionGroup.MAPS,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.VESTIGIAL]: {
    label: "Vestigial",
    description: "Whether the item is Vestigial",
    group: ConditionGroup.GEAR,
    type: ConditionInputType.CHECKBOX,
    defaultValue: false,
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.RAW]: {
    label: "Unsupported",
    description: "A condition Chromatic does not understand, kept as written",
    group: ConditionGroup.UNUSED,
    type: ConditionInputType.TEXT,
    defaultValue: "",
  },
  [ConditionKey.UNIQUE_TIERS]: {
    label: "Unique Tiers",
    description: "Filter by unique item categories from PoE Ladder",
    group: ConditionGroup.UNIQUES,
    type: ConditionInputType.CATEGORIES,
    defaultValue: [],
    validFor: ValidFor.PoE1,
  },
  [ConditionKey.MISSING_UNIQUES]: {
    label: "Missing Uniques",
    description: "Filter by uniques you haven't collected from PoE Ladder",
    group: ConditionGroup.UNIQUES,
    type: ConditionInputType.CATEGORIES,
    defaultValue: [],
    validFor: ValidFor.PoE1,
  },
};

class HeightCondition implements ValueCondition<number> {
  readonly key = ConditionKey.HEIGHT;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Height ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}
class WidthCondition implements ValueCondition<number> {
  readonly key = ConditionKey.WIDTH;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Width ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}
class ItemLevelCondition implements ValueCondition<number> {
  readonly key = ConditionKey.ITEM_LEVEL;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `ItemLevel ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class QualityCondition implements ValueCondition<number> {
  readonly key = ConditionKey.QUALITY;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Quality ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class GemLevelCondition implements ValueCondition<number> {
  readonly key = ConditionKey.GEM_LEVEL;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `GemLevel ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class WaystoneTierCondition implements ValueCondition<number> {
  readonly key = ConditionKey.WAYSTONE_TIER;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `WaystoneTier ${this.operator} ${this.value}`;
  }
}
class MapTierCondition implements ValueCondition<number> {
  readonly key = ConditionKey.MAP_TIER;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value =
      opts?.value ?? (conditionTypes[this.key].defaultValue as number);
    createMutable(this);
  }

  serialize(): string {
    return `MapTier ${this.operator} ${this.value}`;
  }
}

class AreaLevelCondition implements ValueCondition<number> {
  readonly key = ConditionKey.AREA_LEVEL;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `AreaLevel ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class DropLevelCondition implements ValueCondition<number> {
  readonly key = ConditionKey.DROP_LEVEL;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `DropLevel ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class CorruptedModsCondition implements ValueCondition<number> {
  readonly key = ConditionKey.CORRUPTED_MODS;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.NONE;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `CorruptedMods ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

function quoteFilterValue(v: string): string {
  return `"${v.replace(/^"|"$/g, "")}"`;
}

export class BaseTypeCondition implements ListCondition<string> {
  readonly key = ConditionKey.BASE_TYPE;
  readonly type = ConditionType.LIST;
  value: string[];
  constructor(opts: { value: string[] }) {
    this.value = opts.value;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    return `BaseType ${Operator.EXACT} ${this.value.map(quoteFilterValue).join(" ")}`;
  }
}

export class RawBaseTypeCondition implements ListCondition<string> {
  readonly key = ConditionKey.RAW_BASE_TYPE;
  readonly type = ConditionType.LIST;
  value: string[];
  constructor(opts: { value: string[] }) {
    this.value = opts.value;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    return `BaseType ${this.value.map(quoteFilterValue).join(" ")}`;
  }
}

export class ClassesCondition implements ListCondition<string> {
  readonly key = ConditionKey.CLASSES;
  readonly type = ConditionType.LIST;
  value: string[];
  operator: Operator;
  constructor(opts?: { value?: string[]; operator?: Operator }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    this.operator = opts?.operator ?? Operator.EXACT;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    return `Class ${this.operator ? `${this.operator} ` : ""}${this.value.map(quoteFilterValue).join(" ")}`;
  }
}

export class RarityCondition implements ListCondition<Rarity> {
  readonly key = ConditionKey.RARITY;
  readonly type = ConditionType.LIST;
  value: Rarity[];
  operator?: Operator;
  constructor(opts?: { value?: Rarity[]; operator?: Operator }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    this.operator = opts?.operator;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    if (this.operator) {
      return `Rarity ${this.operator} ${this.value.join(" ")}`;
    }
    return `Rarity ${this.value.join(" ")}`;
  }
}

class IdentifiedCondition implements BoolCondition {
  readonly key = ConditionKey.IDENTIFIED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Identified ${this.value ? "True" : "False"}`;
  }
}

class CorruptedCondition implements BoolCondition {
  readonly key = ConditionKey.CORRUPTED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Corrupted ${this.value ? "True" : "False"}`;
  }
}

class AlternateQualityCondition implements BoolCondition {
  readonly key = ConditionKey.ALTERNATE_QUALITY;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE1;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `AlternateQuality ${this.value ? "True" : "False"}`;
  }
}

class AlwaysShowCondition implements BoolCondition {
  readonly key = ConditionKey.ALWAYS_SHOW;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE2;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `AlwaysShow ${this.value ? "True" : "False"}`;
  }
}

class ElderItemCondition implements BoolCondition {
  readonly key = ConditionKey.ELDER_ITEM;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE1;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `ElderItem ${this.value ? "True" : "False"}`;
  }
}

class FoulbornCondition implements BoolCondition {
  readonly key = ConditionKey.FOULBORN;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE1;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Foulborn ${this.value ? "True" : "False"}`;
  }
}

class HasVaalUniqueModCondition implements BoolCondition {
  readonly key = ConditionKey.HAS_VAAL_UNIQUE_MOD;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE2;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `HasVaalUniqueMod ${this.value ? "True" : "False"}`;
  }
}

class IsVaalUniqueCondition implements BoolCondition {
  readonly key = ConditionKey.IS_VAAL_UNIQUE;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE2;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `IsVaalUnique ${this.value ? "True" : "False"}`;
  }
}

class MemoryStrandsCondition implements ValueCondition<number> {
  readonly key = ConditionKey.MEMORY_STRANDS;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  validFor: ValidFor = ValidFor.PoE1;

  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `MemoryStrands ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class ShaperItemCondition implements BoolCondition {
  readonly key = ConditionKey.SHAPER_ITEM;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE1;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `ShaperItem ${this.value ? "True" : "False"}`;
  }
}

class TwiceCorruptedCondition implements BoolCondition {
  readonly key = ConditionKey.TWICE_CORRUPTED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `TwiceCorrupted ${this.value ? "True" : "False"}`;
  }
}

class UnidentifiedItemTierCondition implements ValueCondition<number> {
  readonly key = ConditionKey.UNIDENTIFIED_ITEM_TIER;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;

  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `UnidentifiedItemTier ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class ZanaMemoryCondition implements BoolCondition {
  readonly key = ConditionKey.ZANA_MEMORY;
  readonly type = ConditionType.BOOL;
  value: boolean;
  validFor: ValidFor = ValidFor.PoE1;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `ZanaMemory ${this.value ? "True" : "False"}`;
  }
}

class ExceptionalCondition implements BoolCondition {
  readonly key = ConditionKey.EXCEPTIONAL;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Exceptional ${this.value ? "True" : "False"}`;
  }
}

class FatedCondition implements BoolCondition {
  readonly key = ConditionKey.FATED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Fated ${this.value ? "True" : "False"}`;
  }
}

class ImbuedCondition implements BoolCondition {
  readonly key = ConditionKey.IMBUED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Imbued ${this.value ? "True" : "False"}`;
  }
}

class MirageMapCondition implements BoolCondition {
  readonly key = ConditionKey.MIRAGE_MAP;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `MirageMap ${this.value ? "True" : "False"}`;
  }
}

class VestigialCondition implements BoolCondition {
  readonly key = ConditionKey.VESTIGIAL;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Vestigial ${this.value ? "True" : "False"}`;
  }
}

export class RawCondition implements Condition<string> {
  readonly key = ConditionKey.RAW;
  readonly type = ConditionType.VALUE;
  value: string;
  constructor(opts?: { value?: string }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return this.value;
  }
}

class StackSizeCondition implements ValueCondition<number> {
  readonly key = ConditionKey.STACK_SIZE;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `StackSize ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class SearingExarchImplicitCondition implements ValueCondition<number> {
  readonly key = ConditionKey.SEARING_EXARCH_IMPLICIT;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `HasSearingExarchImplicit ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class EaterImplicitCondition implements ValueCondition<number> {
  readonly key = ConditionKey.EATER_IMPLICIT;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `HasEaterOfWorldsImplicit ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class BaseDefencePercentileCondition implements ValueCondition<number> {
  readonly key = ConditionKey.BASE_DEFENCE_PERCENTILE;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `BaseDefencePercentile ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class BaseArmourCondition implements ValueCondition<number> {
  readonly key = ConditionKey.BASE_ARMOUR;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `BaseArmour ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class BaseEvasionCondition implements ValueCondition<number> {
  readonly key = ConditionKey.BASE_EVASION;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `BaseEvasion ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class BaseEnergyShieldCondition implements ValueCondition<number> {
  readonly key = ConditionKey.BASE_ENERGY_SHIELD;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `BaseEnergyShield ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class BaseWardCondition implements ValueCondition<number> {
  readonly key = ConditionKey.BASE_WARD;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `BaseWard ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class EnchantmentPassiveNumCondition implements ValueCondition<number> {
  readonly key = ConditionKey.ENCHANTMENT_PASSIVE_NUM;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `EnchantmentPassiveNum ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class EnchantmentPassiveNodeCondition implements ListCondition<string> {
  readonly key = ConditionKey.ENCHANTMENT_PASSIVE_NODE;
  readonly type = ConditionType.LIST;
  value: string[];
  constructor(opts?: { value?: string[] }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    return `EnchantmentPassiveNode ${this.value.map(quoteFilterValue).join(" ")}`;
  }
}

class InfluenceCondition implements ListCondition<Influence> {
  readonly key = ConditionKey.INFLUENCE;
  readonly type = ConditionType.LIST;
  value: Influence[];
  constructor(opts?: { value?: Influence[] }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    return `HasInfluence ${this.value.join(" ")}`;
  }
}

class ExplicitModCondition implements ListCondition<string> {
  readonly key = ConditionKey.EXPLICIT_MOD;
  readonly type = ConditionType.LIST;
  value: string[];
  operator: Operator;
  stack: number;

  constructor(opts?: {
    value: string[];
    operator: Operator;
    stack: number;
  }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    this.operator = opts?.operator ?? Operator.GTE;
    this.stack = opts?.stack ?? 1;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";

    return `HasExplicitMod ${this.operator}${this.stack} ${this.value.map(quoteFilterValue).join(" ")}`;
  }
}

class EnchantmentCondition implements ListCondition<string> {
  readonly key = ConditionKey.ENCHANTMENT;
  readonly type = ConditionType.LIST;
  value: string[];
  constructor(opts?: { value?: string[] }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    return `HasEnchantment ${this.value.map(quoteFilterValue).join(" ")}`;
  }
}

class ArchnemesisModCondition implements ListCondition<string> {
  readonly key = ConditionKey.ARCHNEMESIS_MOD;
  readonly type = ConditionType.LIST;
  value: string[];
  constructor(opts?: { value?: string[] }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    if (!this.value.length) return "";
    return `ArchnemesisMod ${this.value.map(quoteFilterValue).join(" ")}`;
  }
}

class TransfiguredGemCondition implements BoolCondition {
  readonly key = ConditionKey.TRANSFIGURED_GEM;
  readonly type = ConditionType.BOOL;
  value: boolean;
  names: string[];
  constructor(opts?: { value?: boolean; names?: string[] }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    this.names = opts?.names ?? [];
    createMutable(this);
  }

  serialize(): string {
    if (this.value && this.names.length) {
      return `TransfiguredGem ${this.names.map(quoteFilterValue).join(" ")}`;
    }
    return `TransfiguredGem ${this.value ? "True" : "False"}`;
  }
}

class ElderMapCondition implements BoolCondition {
  readonly key = ConditionKey.ELDER_MAP;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `ElderMap ${this.value ? "True" : "False"}`;
  }
}

class ShapedMapCondition implements BoolCondition {
  readonly key = ConditionKey.SHAPED_MAP;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `ShapedMap ${this.value ? "True" : "False"}`;
  }
}

class BlightedMapCondition implements BoolCondition {
  readonly key = ConditionKey.BLIGHTED_MAP;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `BlightedMap ${this.value ? "True" : "False"}`;
  }
}

class UberBlightedMapCondition implements BoolCondition {
  readonly key = ConditionKey.UBER_BLIGHTED_MAP;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `UberBlightedMap ${this.value ? "True" : "False"}`;
  }
}

class HasImplicitModCondition implements BoolCondition {
  readonly key = ConditionKey.HAS_IMPLICIT_MOD;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `HasImplicitMod ${this.value ? "True" : "False"}`;
  }
}

class ScourgedCondition implements BoolCondition {
  readonly key = ConditionKey.SCOURGED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Scourged ${this.value ? "True" : "False"}`;
  }
}

class FracturedCondition implements BoolCondition {
  readonly key = ConditionKey.FRACTURED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `FracturedItem ${this.value ? "True" : "False"}`;
  }
}

class MirroredCondition implements BoolCondition {
  readonly key = ConditionKey.MIRRORED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Mirrored ${this.value ? "True" : "False"}`;
  }
}

class AnyEnchantmentCondition implements BoolCondition {
  readonly key = ConditionKey.ANY_ENCHANTMENT;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `AnyEnchantment ${this.value ? "True" : "False"}`;
  }
}

class SynthesisedCondition implements BoolCondition {
  readonly key = ConditionKey.SYNTHESISED;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `SynthesisedItem ${this.value ? "True" : "False"}`;
  }
}

class ReplicaCondition implements BoolCondition {
  readonly key = ConditionKey.REPLICA;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `Replica ${this.value ? "True" : "False"}`;
  }
}

class CrucibleTreeCondition implements BoolCondition {
  readonly key = ConditionKey.CRUCIBLE_TREE;
  readonly type = ConditionType.BOOL;
  value: boolean;
  constructor(opts?: { value?: boolean }) {
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `HasCruciblePassiveTree ${this.value ? "True" : "False"}`;
  }
}

class LinkedSocketsCondition implements ValueCondition<number> {
  readonly key = ConditionKey.LINKED_SOCKETS;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: number;
  constructor(opts?: { operator?: Operator; value?: number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `LinkedSockets ${this.operator} ${this.value}`;
  }
}

class SocketsCondition implements ValueCondition<string> {
  readonly key = ConditionKey.SOCKETS;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: string;
  constructor(opts?: { operator?: Operator; value?: string | number }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = String(opts?.value ?? conditionTypes[this.key].defaultValue);
    createMutable(this);
  }

  serialize(): string {
    return `Sockets ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

class SocketGroupCondition implements ValueCondition<string> {
  readonly key = ConditionKey.SOCKET_GROUP;
  readonly type = ConditionType.VALUE;
  operator: Operator;
  value: string;
  constructor(opts?: { operator?: Operator; value?: string }) {
    this.operator = opts?.operator ?? Operator.EXACT;
    this.value = opts?.value ?? conditionTypes[this.key].defaultValue;
    createMutable(this);
  }

  serialize(): string {
    return `SocketGroup ${this.operator ? `${this.operator} ` : ""}${this.value}`;
  }
}

export class UniqueTiersCondition implements ListCondition<string> {
  readonly key = ConditionKey.UNIQUE_TIERS;
  readonly type = ConditionType.LIST;
  value: string[];
  leagueSlug: string;

  constructor(opts?: { value?: string[]; leagueSlug?: string }) {
    this.value = opts?.value ?? [];
    this.leagueSlug = opts?.leagueSlug ?? "";
    createMutable(this);
  }

  serialize(): string {
    return "";
  }
}

export class MissingUniquesCondition implements ListCondition<string> {
  readonly key = ConditionKey.MISSING_UNIQUES;
  readonly type = ConditionType.LIST;
  value: string[];
  leagueSlug: string;
  display: "league" | "combined";

  constructor(opts?: {
    value?: string[];
    leagueSlug?: string;
    display?: "league" | "combined";
  }) {
    this.value = opts?.value ?? [];
    this.leagueSlug = opts?.leagueSlug ?? "";
    this.display = opts?.display ?? "league";
    createMutable(this);
  }

  serialize(): string {
    return "";
  }
}

const verifyConstructors = <
  T extends {
    [K in keyof T]: new (
      ...args: ConstructorParameters<T[K]>
    ) => { key: K };
  },
>(
  x: T,
) => x;

const conditionConstructors = verifyConstructors({
  [ConditionKey.HEIGHT]: HeightCondition,
  [ConditionKey.WIDTH]: WidthCondition,
  [ConditionKey.ITEM_LEVEL]: ItemLevelCondition,
  [ConditionKey.QUALITY]: QualityCondition,
  [ConditionKey.GEM_LEVEL]: GemLevelCondition,
  [ConditionKey.MAP_TIER]: MapTierCondition,
  [ConditionKey.WAYSTONE_TIER]: WaystoneTierCondition,
  [ConditionKey.AREA_LEVEL]: AreaLevelCondition,
  [ConditionKey.DROP_LEVEL]: DropLevelCondition,
  [ConditionKey.STACK_SIZE]: StackSizeCondition,
  [ConditionKey.SEARING_EXARCH_IMPLICIT]: SearingExarchImplicitCondition,
  [ConditionKey.EATER_IMPLICIT]: EaterImplicitCondition,
  [ConditionKey.BASE_DEFENCE_PERCENTILE]: BaseDefencePercentileCondition,
  [ConditionKey.BASE_ARMOUR]: BaseArmourCondition,
  [ConditionKey.BASE_EVASION]: BaseEvasionCondition,
  [ConditionKey.BASE_ENERGY_SHIELD]: BaseEnergyShieldCondition,
  [ConditionKey.BASE_WARD]: BaseWardCondition,
  [ConditionKey.BASE_TYPE]: BaseTypeCondition,
  [ConditionKey.RAW_BASE_TYPE]: RawBaseTypeCondition,
  [ConditionKey.SOCKET_GROUP]: SocketGroupCondition,
  [ConditionKey.ENCHANTMENT_PASSIVE_NODE]: EnchantmentPassiveNodeCondition,
  [ConditionKey.ENCHANTMENT_PASSIVE_NUM]: EnchantmentPassiveNumCondition,
  [ConditionKey.RARITY]: RarityCondition,
  [ConditionKey.INFLUENCE]: InfluenceCondition,
  [ConditionKey.EXPLICIT_MOD]: ExplicitModCondition,
  [ConditionKey.ENCHANTMENT]: EnchantmentCondition,
  [ConditionKey.ARCHNEMESIS_MOD]: ArchnemesisModCondition,
  [ConditionKey.TRANSFIGURED_GEM]: TransfiguredGemCondition,
  [ConditionKey.ELDER_MAP]: ElderMapCondition,
  [ConditionKey.SHAPED_MAP]: ShapedMapCondition,
  [ConditionKey.BLIGHTED_MAP]: BlightedMapCondition,
  [ConditionKey.UBER_BLIGHTED_MAP]: UberBlightedMapCondition,
  [ConditionKey.HAS_IMPLICIT_MOD]: HasImplicitModCondition,
  [ConditionKey.IDENTIFIED]: IdentifiedCondition,
  [ConditionKey.SCOURGED]: ScourgedCondition,
  [ConditionKey.FRACTURED]: FracturedCondition,
  [ConditionKey.MIRRORED]: MirroredCondition,
  [ConditionKey.CORRUPTED]: CorruptedCondition,
  [ConditionKey.ANY_ENCHANTMENT]: AnyEnchantmentCondition,
  [ConditionKey.SYNTHESISED]: SynthesisedCondition,
  [ConditionKey.REPLICA]: ReplicaCondition,
  [ConditionKey.CRUCIBLE_TREE]: CrucibleTreeCondition,
  [ConditionKey.LINKED_SOCKETS]: LinkedSocketsCondition,
  [ConditionKey.SOCKETS]: SocketsCondition,
  [ConditionKey.CLASSES]: ClassesCondition,
  [ConditionKey.CORRUPTED_MODS]: CorruptedModsCondition,
  [ConditionKey.ALTERNATE_QUALITY]: AlternateQualityCondition,
  [ConditionKey.ALWAYS_SHOW]: AlwaysShowCondition,
  [ConditionKey.ELDER_ITEM]: ElderItemCondition,
  [ConditionKey.FOULBORN]: FoulbornCondition,
  [ConditionKey.HAS_VAAL_UNIQUE_MOD]: HasVaalUniqueModCondition,
  [ConditionKey.IS_VAAL_UNIQUE]: IsVaalUniqueCondition,
  [ConditionKey.MEMORY_STRANDS]: MemoryStrandsCondition,
  [ConditionKey.SHAPER_ITEM]: ShaperItemCondition,
  [ConditionKey.TWICE_CORRUPTED]: TwiceCorruptedCondition,
  [ConditionKey.UNIDENTIFIED_ITEM_TIER]: UnidentifiedItemTierCondition,
  [ConditionKey.ZANA_MEMORY]: ZanaMemoryCondition,
  [ConditionKey.EXCEPTIONAL]: ExceptionalCondition,
  [ConditionKey.FATED]: FatedCondition,
  [ConditionKey.IMBUED]: ImbuedCondition,
  [ConditionKey.MIRAGE_MAP]: MirageMapCondition,
  [ConditionKey.VESTIGIAL]: VestigialCondition,
  [ConditionKey.RAW]: RawCondition,
  [ConditionKey.UNIQUE_TIERS]: UniqueTiersCondition,
  [ConditionKey.MISSING_UNIQUES]: MissingUniquesCondition,
});

type ConditionConstructors = typeof conditionConstructors;
type Instance<T extends Function> = T["prototype"];
type ConditionKeys = keyof ConditionConstructors;

export type Conditions = Instance<
  ConditionConstructors[keyof ConditionConstructors]
>;

export function createCondition<
  K extends ConditionKeys,
  I extends Instance<ConditionConstructors[K]>,
>(kind: K, ...args: ConstructorParameters<ConditionConstructors[K]>): I {
  const Ctor = conditionConstructors[kind];
  if (!Ctor) {
    throw new Error(`Unknown condition "${kind}"`);
  }
  // @ts-expect-error - TS cannot verify that the constructor matches the key because of the generic K
  return new Ctor(...args);
}

export function isConditionKey(key: string): key is ConditionKeys {
  return key in conditionConstructors;
}

export function convertRawToConditions(objs: Conditions[]): Conditions[] {
  const conditions: Conditions[] = [];
  for (const condition of objs) {
    if (!isConditionKey(condition.key)) {
      console.warn(`Dropping unknown condition "${condition.key}"`);
      continue;
    }
    conditions.push(createCondition(condition.key, condition as any));
  }
  return conditions;
}

const RENAMED_CLASSES: Record<number, Record<string, string[]>> = {
  2: { Shields: ["Tower Shields", "Targes", "Crest Shields"] },
};

export function migrateRenamedClasses(
  conditions: Conditions[],
  poeVersion: number,
): Conditions[] {
  const renamed = RENAMED_CLASSES[poeVersion] ?? {};
  return conditions.map((condition) => {
    if (condition.key !== ConditionKey.CLASSES) return condition;
    if (!condition.value.some((name) => name in renamed)) return condition;
    return new ClassesCondition({
      operator: condition.operator,
      value: [
        ...new Set(condition.value.flatMap((name) => renamed[name] ?? [name])),
      ],
    });
  });
}

export function serializeConditions(conditions: Conditions[]) {
  const strs = [];
  for (const condition of conditions) {
    strs.push(condition.serialize());
  }
  return strs;
}

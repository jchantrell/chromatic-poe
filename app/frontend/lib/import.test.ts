import { describe, expect, it, vi } from "vitest";

vi.mock("solid-js/store", () => ({
  createMutable: <T>(obj: T) => obj,
}));

vi.mock("./items", () => ({
  itemIndex: {
    classes: [],
    findItemByBase: (name: string) =>
      name === "Chaos Orb" ? { name: "Chaos Orb" } : undefined,
    findItemByName: (name: string) =>
      name === "Chaos Orb"
        ? { name: "Chaos Orb", category: "Currency", base: "Chaos Orb" }
        : undefined,
  },
}));

import { serializeActions } from "./action";
import { ConditionKey, serializeConditions } from "./condition";
import { importFilter, parseExistingFilter } from "./import";

async function roundTrip(block: string) {
  const { rules } = await importFilter(block);
  return rules.map((rule) => ({
    rule,
    conditions: serializeConditions(rule.conditions),
    actions: serializeActions(rule.actions),
  }));
}

describe("parseExistingFilter", () => {
  it("splits blocks, conditions, actions and Continue", () => {
    const { rules, skipped } = parseExistingFilter(
      "Show # currency\n  Class Currency\n  SetFontSize 40\n  Continue\nHide\n",
    );
    expect(skipped).toEqual([]);
    expect(rules).toHaveLength(2);
    expect(rules[0]).toMatchObject({
      type: "Show",
      continue: true,
      comment: "currency",
    });
    expect(rules[0].conditions[0].property).toBe("Class");
    expect(rules[0].actions[0].type).toBe("SetFontSize");
    expect(rules[1].type).toBe("Hide");
  });

  it("skips Import statements instead of treating them as conditions", () => {
    const { rules, skipped } = parseExistingFilter(
      'Import "base.filter"\nShow\n  Import "more.filter" Optional\n  ItemLevel > 5\n',
    );
    expect(skipped).toEqual([
      'Import "base.filter"',
      'Import "more.filter" Optional',
    ]);
    expect(rules[0].conditions).toHaveLength(1);
  });

  it("splits operators glued to the value", () => {
    const { rules } = parseExistingFilter("Show\n  ItemLevel >=80\n");
    expect(rules[0].conditions[0]).toMatchObject({
      operator: ">=",
      values: ["80"],
    });
  });

  it("keeps a # inside quotes", () => {
    const { rules } = parseExistingFilter(
      'Show\n  CustomAlertSound "a#b.mp3" 100 # loud\n',
    );
    expect(rules[0].actions[0].params).toEqual(["a#b.mp3", "100"]);
  });
});

describe("importFilter conditions", () => {
  it.each([
    "Exceptional True",
    "Fated True",
    "Imbued False",
    "MirageMap True",
    "Vestigial True",
    "TwiceCorrupted True",
    "UnidentifiedItemTier >= 4",
    "HasSearingExarchImplicit >= 6",
    "Sockets > 0",
    "Sockets >= 5GGG",
    "SocketGroup >= 5GGG",
    "Rarity <= Rare",
    "Rarity Normal Magic",
    "HasInfluence Shaper Elder",
    'HasExplicitMod >=2 "Tyrannical" "of Haste"',
    'HasEnchantment "Enchantment Bane Damage 2"',
    'ArchnemesisMod "Toxic"',
    'TransfiguredGem "Leap Slam"',
    "TransfiguredGem True",
    'Class == "Body Armours" "Helmets"',
    'Class "Shield"',
    "ItemLevel ! 80",
    "AreaLevel != 68",
    "Quality = 20",
  ])("round-trips %s", async (line) => {
    const [result] = await roundTrip(`Show\n  ${line}\n`);
    expect(result.conditions).toEqual([line]);
  });

  it("keeps unknown conditions verbatim instead of throwing", async () => {
    const [result] = await roundTrip(
      'Show\n  SomeFutureCondition >= 3 "x"\n  ItemLevel > 5\n',
    );
    expect(result.rule.conditions[0].key).toBe(ConditionKey.RAW);
    expect(result.conditions).toEqual([
      'SomeFutureCondition >= 3 "x"',
      "ItemLevel > 5",
    ]);
  });

  it.each([
    'BaseType != "Scroll of Wisdom"',
    'SocketGroup "RGB" "WWW"',
    "SocketGroup RGB",
    "HasInfluence == Shaper Elder",
    'Class "Currency"',
  ])("does not change the meaning of %s", async (line) => {
    const [result] = await roundTrip(`Show\n  ${line}\n`);
    expect(result.conditions).toEqual([line]);
    expect(result.rule.bases).toEqual([]);
  });

  it("resolves exact bases to items and keeps substring bases raw", async () => {
    const [result] = await roundTrip(
      'Show\n  BaseType == "Chaos Orb" "Mystery Orb"\n  BaseType "Orb of"\n',
    );
    expect(result.rule.bases.map((base) => base.name)).toEqual([
      "Chaos Orb",
      "Mystery Orb",
    ]);
    expect(result.rule.bases[0].category).toBe("Currency");
    expect(result.conditions).toEqual(['BaseType "Orb of"']);
  });
});

describe("importFilter blocks", () => {
  it("keeps Minimal blocks distinct from Hide", async () => {
    const [minimal, hide] = await roundTrip("Minimal\nHide\n");
    expect(minimal.rule).toMatchObject({ show: false, minimal: true });
    expect(hide.rule).toMatchObject({ show: false, minimal: false });
  });
});

describe("importFilter actions", () => {
  it.each([
    "PlayAlertSoundPositional 16 50",
    "PlayAlertSound 1 100",
    'CustomAlertSound "my sound.mp3" 120',
    'CustomAlertSoundOptional "Map.mp3" 100',
    "DisableDropSoundIfAlertSound",
    "EnableDropSoundIfAlertSound",
    "DisableDropSound",
    "EnableDropSound",
    "MinimapIcon 2 Cyan Diamond",
    "PlayEffect Red Temp",
    "SetFontSize 45",
    "SetTextColor 0 0 0 0",
    "SetBackgroundColor 255 255 255 255",
  ])("round-trips %s", async (line) => {
    const [result] = await roundTrip(`Show\n  ${line}\n`);
    expect(result.actions).toEqual([line]);
  });

  it.each([
    "PlayAlertSound None",
    "PlayAlertSoundPositional None",
    'CustomAlertSound "None"',
    "MinimapIcon -1",
    "PlayEffect None",
  ])("keeps the disabling form %s", async (line) => {
    const [result] = await roundTrip(`Show\n  ${line}\n`);
    expect(result.actions).toEqual([line]);
  });

  it("lets a later action of the same kind replace an earlier one", async () => {
    const [off] = await roundTrip(
      "Show\n  PlayEffect Red\n  PlayEffect None\n",
    );
    const [on] = await roundTrip("Show\n  PlayEffect None\n  PlayEffect Red\n");
    expect(off.actions).toEqual(["PlayEffect None"]);
    expect(on.actions).toEqual(["PlayEffect Red"]);
  });

  it("applies the documented default alpha per colour action", async () => {
    const [result] = await roundTrip(
      "Show\n  SetTextColor 1 2 3\n  SetBorderColor 1 2 3\n  SetBackgroundColor 1 2 3\n",
    );
    expect(result.rule.actions.text?.a).toBe(255);
    expect(result.rule.actions.border?.a).toBe(255);
    expect(result.rule.actions.background?.a).toBe(240);
  });

  it("applies the documented default volumes", async () => {
    const [alert] = await roundTrip("Show\n  PlayAlertSound 3\n");
    const [custom] = await roundTrip('Show\n  CustomAlertSound "a.mp3"\n');
    expect(alert.rule.actions.sound?.volume).toBe(50);
    expect(custom.rule.actions.sound?.volume).toBe(100);
  });
});

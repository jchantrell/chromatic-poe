import { camelCase } from "@app/lib/utils";
import { ulid } from "ulid";
import {
  type Actions,
  Color,
  type ColorAction,
  IconSize,
  Shape,
} from "./action";
import {
  ConditionInputType,
  ConditionKey,
  type Conditions,
  conditionTypes,
  createCondition,
  isConditionKey,
  Operator,
  type Rarity,
} from "./condition";
import type { FilterItem, FilterRule } from "./filter";
import { itemIndex } from "./items";
import { resolveDefaultSoundId } from "./sounds";

type BlockType = "Show" | "Hide" | "Minimal";

interface Token {
  text: string;
  quoted: boolean;
}

interface ParsedFilterAction {
  type: string;
  params: string[];
  raw: string;
}

export interface ParsedFilterCondition {
  property: string;
  operator: Operator | null;
  values: string[];
  raw: string;
}

export interface ParsedFilterRule {
  type: BlockType;
  conditions: ParsedFilterCondition[];
  actions: ParsedFilterAction[];
  comment?: string;
  continue: boolean;
}

export interface ParsedFilter {
  rules: ParsedFilterRule[];
  skipped: string[];
}

export interface ImportResult {
  rules: FilterRule[];
  skipped: string[];
}

const OPERATOR_PATTERN = /^(==|=|!=|!|<=|>=|<|>)(.*)$/;

const ACTION_KEYWORDS = new Set([
  "SetBorderColor",
  "SetTextColor",
  "SetBackgroundColor",
  "SetFontSize",
  "PlayAlertSound",
  "PlayAlertSoundPositional",
  "CustomAlertSound",
  "CustomAlertSoundOptional",
  "DisableDropSound",
  "EnableDropSound",
  "DisableDropSoundIfAlertSound",
  "EnableDropSoundIfAlertSound",
  "MinimapIcon",
  "PlayEffect",
]);

const PROPERTY_KEYS: Record<string, ConditionKey> = {
  Class: ConditionKey.CLASSES,
};

const DEFAULT_ALPHA = { text: 255, border: 255, background: 240 } as const;
const DEFAULT_ALERT_VOLUME = 50;
const DEFAULT_CUSTOM_VOLUME = 100;

const NEGATIONS: (Operator | null)[] = [Operator.NEQ, Operator.NEQ2];

const ACTION_KEYS: Record<string, keyof Actions> = {
  MinimapIcon: "icon",
  PlayEffect: "beam",
  PlayAlertSound: "sound",
  PlayAlertSoundPositional: "sound",
  CustomAlertSound: "sound",
  CustomAlertSoundOptional: "sound",
};

function isNegatedBaseType(condition: ParsedFilterCondition): boolean {
  return (
    condition.property === "BaseType" && NEGATIONS.includes(condition.operator)
  );
}

function splitComment(line: string): [content: string, comment: string] {
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '"') inQuotes = !inQuotes;
    if (line[i] === "#" && !inQuotes) {
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    }
  }
  return [line.trim(), ""];
}

function tokenize(content: string): Token[] {
  return [...content.matchAll(/"([^"]*)"|(\S+)/g)].map((match) =>
    match[1] !== undefined
      ? { text: match[1], quoted: true }
      : { text: match[2], quoted: false },
  );
}

/** Splits a leading operator off the value tokens, glued (">=5") or not. */
function splitOperator(tokens: Token[]): [Operator | null, Token[]] {
  const [first, ...rest] = tokens;
  if (!first || first.quoted) return [null, tokens];

  const match = first.text.match(OPERATOR_PATTERN);
  if (!match) return [null, tokens];

  const operator = match[1] as Operator;
  return match[2]
    ? [operator, [{ text: match[2], quoted: false }, ...rest]]
    : [operator, rest];
}

function parseCondition(content: string): ParsedFilterCondition {
  const [property, ...valueTokens] = tokenize(content);
  const [operator, values] = splitOperator(valueTokens);
  return {
    property: property.text,
    operator,
    values: values.map((token) => token.text),
    raw: content,
  };
}

function parseAction(content: string): ParsedFilterAction {
  const [type, ...params] = tokenize(content);
  return {
    type: type.text,
    params: params.map((token) => token.text),
    raw: content,
  };
}

export function parseExistingFilter(content: string): ParsedFilter {
  const rules: ParsedFilterRule[] = [];
  const skipped: string[] = [];
  let rule: ParsedFilterRule | null = null;
  let comment: string | undefined;
  let section: string | undefined;
  let foundFirstSection = false;

  const lines = content.split("\n").map((line) => line.trim());

  for (const line of lines) {
    if (!line) continue;
    if (line.startsWith("#====") || line.startsWith("#----")) {
      continue;
    }

    const sectionMatch = line.match(/^#\s*\[{1,2}(\d+)\]{1,2}\s*(.+)$/);
    if (sectionMatch) {
      section = `[${sectionMatch[1]}] ${sectionMatch[2]}`;
      foundFirstSection = true;
      continue;
    }

    if (line.startsWith("#")) {
      if (line.startsWith("# Show") || line.startsWith("# Hide")) {
        continue;
      }
      if (!foundFirstSection || section) {
        comment = line.slice(1).trim();
      }
      continue;
    }

    const [key, commentPart] = splitComment(line);
    if (!key) continue;

    if (/^(Show|Hide|Minimal)$/.test(key)) {
      if (rule) {
        rules.push(rule);
      }

      rule = {
        type: key as BlockType,
        conditions: [],
        actions: [],
        comment: foundFirstSection ? section : comment || commentPart,
        continue: false,
      };
      comment = undefined;
      continue;
    }

    const keyword = key.split(/\s+/)[0];

    if (!rule || keyword === "Import") {
      skipped.push(key);
      continue;
    }

    if (key === "Continue") {
      rule.continue = true;
    } else if (ACTION_KEYWORDS.has(keyword)) {
      rule.actions.push(parseAction(key));
    } else {
      rule.conditions.push(parseCondition(key));
    }
  }

  if (rule) {
    rules.push(rule);
  }

  return { rules, skipped };
}

function toBool(values: string[]): boolean {
  return values[0]?.toLowerCase() === "true";
}

function convertExplicitMod(condition: ParsedFilterCondition): Conditions {
  const { operator, values } = condition;
  const hasStack =
    operator !== null && values.length > 0 && /^\d+$/.test(values[0]);

  return createCondition(ConditionKey.EXPLICIT_MOD, {
    operator: (hasStack ? operator : undefined) as Operator,
    stack: (hasStack ? Number(values[0]) : undefined) as number,
    value: hasStack ? values.slice(1) : values,
  });
}

function convertCondition(condition: ParsedFilterCondition): Conditions {
  const { property, values, raw } = condition;
  const operator = condition.operator ?? undefined;
  const key = PROPERTY_KEYS[property] ?? camelCase(property);

  if (!isConditionKey(key) || !values.length) {
    return createCondition(ConditionKey.RAW, { value: raw });
  }

  switch (key) {
    case ConditionKey.EXPLICIT_MOD:
      return convertExplicitMod(condition);
    case ConditionKey.CLASSES:
      return createCondition(key, {
        operator: operator ?? Operator.NONE,
        value: values,
      });
    case ConditionKey.RARITY:
      return createCondition(key, { operator, value: values as Rarity[] });
    case ConditionKey.TRANSFIGURED_GEM: {
      const isBool = /^(true|false)$/i.test(values[0]);
      return createCondition(key, {
        value: isBool ? toBool(values) : true,
        names: isBool ? [] : values,
      });
    }
  }

  switch (conditionTypes[key].type) {
    case ConditionInputType.CHECKBOX:
      return createCondition(key, { value: toBool(values) } as never);
    case ConditionInputType.SLIDER: {
      const value = Number(values[0]);
      if (Number.isNaN(value)) {
        return createCondition(ConditionKey.RAW, { value: raw });
      }
      return createCondition(key, { operator, value } as never);
    }
    case ConditionInputType.SOCKET:
      if (values.length > 1) {
        return createCondition(ConditionKey.RAW, { value: raw });
      }
      return createCondition(key, {
        operator: operator ?? Operator.NONE,
        value: values[0],
      } as never);
    case ConditionInputType.TEXT_LIST:
    case ConditionInputType.SELECT:
      if (operator) {
        return createCondition(ConditionKey.RAW, { value: raw });
      }
      return createCondition(key, { value: values } as never);
    default:
      return createCondition(ConditionKey.RAW, { value: raw });
  }
}

function convertColor(
  params: string[],
  defaultAlpha: number,
): ColorAction | undefined {
  const [r, g, b, a = defaultAlpha] = params.map(Number);
  if ([r, g, b, a].some((channel) => !Number.isFinite(channel))) {
    return undefined;
  }
  return { r, g, b, a, enabled: true };
}

function parseVolume(param: string | undefined, fallback: number): number {
  const volume = Number(param);
  return param !== undefined && Number.isFinite(volume) ? volume : fallback;
}

function convertIconSize(size: string): IconSize {
  if (size === "2") return IconSize.Small;
  if (size === "1") return IconSize.Medium;
  return IconSize.Large;
}

function convertAction(action: ParsedFilterAction): Partial<Actions> | null {
  const { type, params } = action;

  switch (type) {
    case "SetTextColor": {
      const text = convertColor(params, DEFAULT_ALPHA.text);
      return text ? { text } : null;
    }
    case "SetBackgroundColor": {
      const background = convertColor(params, DEFAULT_ALPHA.background);
      return background ? { background } : null;
    }
    case "SetBorderColor": {
      const border = convertColor(params, DEFAULT_ALPHA.border);
      return border ? { border } : null;
    }
    case "SetFontSize": {
      const fontSize = Number(params[0]);
      return Number.isFinite(fontSize) ? { fontSize } : null;
    }
    case "MinimapIcon": {
      const color = Color[params[1] as keyof typeof Color];
      const shape = Shape[params[2] as keyof typeof Shape];
      if (!color || !shape) return null;
      return {
        icon: { size: convertIconSize(params[0]), color, shape, enabled: true },
      };
    }
    case "PlayEffect": {
      const color = Color[params[0] as keyof typeof Color];
      if (!color) return null;
      return { beam: { enabled: true, color, temp: params[1] === "Temp" } };
    }
    case "DisableDropSound":
    case "DisableDropSoundIfAlertSound":
    case "EnableDropSound":
    case "EnableDropSoundIfAlertSound":
      return {
        dropSound: {
          enabled: true,
          toggle: type.startsWith("Enable"),
          ifAlertSound: type.endsWith("IfAlertSound"),
        },
      };
    case "CustomAlertSound":
    case "CustomAlertSoundOptional": {
      const path = params[0];
      if (!path || path === "None") return null;
      return {
        sound: {
          enabled: true,
          path: { value: path, path, type: "custom" },
          volume: parseVolume(params[1], DEFAULT_CUSTOM_VOLUME),
          optional: type === "CustomAlertSoundOptional",
        },
      };
    }
    case "PlayAlertSound":
    case "PlayAlertSoundPositional": {
      const id = params[0];
      if (!id || id === "None") return null;
      return {
        sound: {
          enabled: true,
          path: { value: resolveDefaultSoundId(id), path: "", type: "default" },
          volume: parseVolume(params[1], DEFAULT_ALERT_VOLUME),
          positional: type === "PlayAlertSoundPositional",
        },
      };
    }
    default:
      return null;
  }
}

/**
 * Actions that cannot be modelled (e.g. "PlayEffect None") are kept verbatim.
 * As in game, a later line of the same kind replaces an earlier one.
 */
function convertActions(parsed: ParsedFilterAction[]): Actions {
  return parsed.reduce<Actions>((actions, action) => {
    const key = ACTION_KEYS[action.type];
    const passthrough = (actions.passthrough ?? []).filter(
      (line) => !key || ACTION_KEYS[line.split(/\s+/)[0]] !== key,
    );
    const converted = convertAction(action);
    if (converted) return { ...actions, ...converted, passthrough };

    const { [key]: _replaced, ...rest } = actions;
    return { ...rest, passthrough: [...passthrough, action.raw] };
  }, {});
}

function convertBases(rule: ParsedFilterRule): {
  bases: FilterItem[];
  rawBases: string[];
} {
  const exactBases = new Set<string>();
  const rawBases: string[] = [];

  for (const condition of rule.conditions) {
    if (condition.property !== "BaseType") continue;
    if (isNegatedBaseType(condition)) continue;
    const isExact =
      condition.operator === Operator.EXACT ||
      condition.operator === Operator.EQ;
    const names = condition.values
      .map((value) => value.trim())
      .filter((value) => value !== "");

    for (const name of names) {
      if (isExact) {
        exactBases.add(itemIndex.findItemByBase(name)?.name ?? name);
      } else {
        rawBases.push(name);
      }
    }
  }

  // Unresolved bases are kept as raw strings so they survive a round-trip.
  // Dropping them would leave the rule matching everything.
  const bases = [...exactBases].map((name) => {
    const item = itemIndex.findItemByName(name);
    return item
      ? {
          name: item.name,
          category: item.category,
          base: item.base,
          enabled: true,
        }
      : { name, category: "", base: name, enabled: true };
  });

  return { bases, rawBases };
}

function convertRule(rule: ParsedFilterRule): FilterRule {
  const { bases, rawBases } = convertBases(rule);
  const rawBaseConditions = rawBases.length
    ? [createCondition(ConditionKey.RAW_BASE_TYPE, { value: rawBases })]
    : [];

  return {
    type: "standard",
    id: ulid(),
    name: rule.comment ?? "",
    show: rule.type === "Show",
    minimal: rule.type === "Minimal",
    enabled: true,
    conditions: [
      ...rawBaseConditions,
      ...rule.conditions
        .filter(
          (condition) =>
            condition.property !== "BaseType" || isNegatedBaseType(condition),
        )
        .map(convertCondition),
    ],
    actions: convertActions(rule.actions),
    bases,
    continue: rule.continue,
  };
}

export async function importFilter(raw: string): Promise<ImportResult> {
  const { rules, skipped } = parseExistingFilter(raw);
  return { rules: rules.map(convertRule), skipped };
}

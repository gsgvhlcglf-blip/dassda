import type { MethodAnswers, MethodQuestionName } from "./method-quiz-content";

export type Method = "lamination" | "vacuum_infusion";

/** Observations made on a physical part. The public adviser has none of these. */
export type VerifiedPart = {
  surface?: "compatible" | "incompatible";
  thermal?: Method | "both" | "neither";
  chemical?: "neither";
  mustUseOriginal?: true;
};

export type CheckId =
  | "role"
  | "load"
  | "flexFunction"
  | "heat"
  | "surface"
  | "originalMaterial"
  | "flex"
  | "impact"
  | "vibration"
  | "uv"
  | "moisture"
  | "chemical"
  | "environment"
  | "mounts"
  | "clearance"
  | "weight"
  | "metal"
  | "mould"
  | "serviceLife"
  | "fitRequirements";

type RuleCategory =
  | "safety"
  | "requirement"
  | "physical"
  | "goal"
  | "production"
  | "economic"
  | "verification"
  | "tie";

type Rule = {
  id: string;
  category: RuleCategory;
  when: (answers: MethodAnswers, verified: VerifiedPart) => boolean;
  evidence:
    | readonly MethodQuestionName[]
    | ((answers: MethodAnswers) => MethodQuestionName[]);
  favors?: Method;
  excludes?: Method;
  blocksProduction?: true;
  engineering?: true;
  conditional?: true;
  checks?: readonly CheckId[];
};

export const isAppearanceGoal = ({ purpose }: MethodAnswers) =>
  purpose.includes("appearance");

export const aimsToReduceWeight = ({ purpose, weight }: MethodAnswers) =>
  purpose.includes("weight") || weight === "reduce" || weight === "minimum";

export const hasIndependentGoal = (a: MethodAnswers) =>
  a.original === "retain" || a.original === "replace" || aimsToReduceWeight(a);

const bodyFlexes = (a: MethodAnswers) =>
  a.flex === "mild" || a.flex === "marked";

const hasComplexMounts = ({ mounts }: MethodAnswers) =>
  mounts === "complex" || mounts === "exact";

const repeatedImpact = ({ impact }: MethodAnswers) =>
  impact === "frequent" || impact === "strong";

export const ruleCategories = [
  "safety",
  "requirement",
  "physical",
  "goal",
  "production",
  "economic",
  "verification",
  "tie",
] as const satisfies readonly RuleCategory[];

// Order within a category is intentional. More specific interactions precede
// the general rules they cover. Risk and exclusions are never traded for points.
export const methodRules = [
  {
    id: "criticalSafety",
    category: "safety",
    evidence: ["safety"],
    when: (a) => a.safety === "critical",
    engineering: true,
    checks: ["role", "load"],
  },
  {
    id: "unknownSafety",
    category: "safety",
    evidence: ["safety", "load"],
    when: (a) =>
      a.safety === "unsure" && (a.load === "unsure" || a.load === "high"),
    conditional: true,
    checks: ["role", "load"],
  },
  {
    id: "functionalFlex",
    category: "physical",
    evidence: ["flex"],
    when: (a) => a.flex === "functional",
    favors: "vacuum_infusion",
    excludes: "lamination",
    engineering: true,
    checks: ["flexFunction"],
  },
  {
    id: "impactAndLoad",
    category: "safety",
    evidence: (a) =>
      a.load === "light" || a.load === "high"
        ? ["impact", "load"]
        : ["impact", "safety"],
    when: (a) =>
      a.impact === "strong" &&
      (a.load === "light" ||
        a.load === "high" ||
        a.safety === "function" ||
        a.safety === "unsure"),
    engineering: true,
    checks: ["impact", "load"],
  },
  {
    id: "unsuitableHeat",
    category: "safety",
    evidence: ["heat"],
    when: (_a, v) => v.thermal === "neither",
    blocksProduction: true,
    checks: ["heat"],
  },
  {
    id: "unsuitableChemical",
    category: "safety",
    evidence: ["environment"],
    when: (_a, v) => v.chemical === "neither",
    blocksProduction: true,
    checks: ["chemical"],
  },
  {
    id: "highLoad",
    category: "safety",
    evidence: ["load"],
    when: (a) => a.load === "high",
    engineering: true,
    checks: ["load"],
  },
  {
    id: "uncertainRole",
    category: "verification",
    evidence: ["safety"],
    when: (a) => a.safety === "unsure" || a.safety === "function",
    conditional: true,
    checks: ["role"],
  },
  {
    id: "retainOriginal",
    category: "requirement",
    evidence: ["original"],
    when: (a) => a.original === "retain",
    favors: "vacuum_infusion",
    excludes: "lamination",
  },
  {
    id: "lessWeight",
    category: "requirement",
    evidence: (a) =>
      a.weight === "reduce" || a.weight === "minimum"
        ? ["weight"]
        : ["purpose"],
    when: (a) => aimsToReduceWeight(a),
    favors: "vacuum_infusion",
    excludes: "lamination",
    checks: ["weight"],
  },
  {
    id: "newPart",
    category: "requirement",
    evidence: ["original"],
    when: (a) => a.original === "replace",
    favors: "vacuum_infusion",
    excludes: "lamination",
  },
  {
    id: "useOriginal",
    category: "requirement",
    evidence: ["original"],
    when: (_a, v) => v.mustUseOriginal === true,
    favors: "lamination",
    excludes: "vacuum_infusion",
  },
  {
    id: "noClearance",
    category: "physical",
    evidence: ["clearance"],
    when: (a) => a.clearance === "none",
    favors: "vacuum_infusion",
    excludes: "lamination",
    conditional: true,
    checks: ["clearance"],
  },
  {
    id: "thermalInfusion",
    category: "physical",
    evidence: ["heat"],
    when: (_a, v) => v.thermal === "vacuum_infusion",
    favors: "vacuum_infusion",
    excludes: "lamination",
    conditional: true,
    checks: ["heat"],
  },
  {
    id: "thermalLamination",
    category: "physical",
    evidence: ["heat"],
    when: (_a, v) => v.thermal === "lamination",
    favors: "lamination",
    excludes: "vacuum_infusion",
    conditional: true,
    checks: ["heat"],
  },
  {
    id: "surfaceIncompatible",
    category: "physical",
    evidence: ["material"],
    when: (_a, v) => v.surface === "incompatible",
    favors: "vacuum_infusion",
    excludes: "lamination",
    conditional: true,
    checks: ["mounts"],
  },
  {
    id: "flexAndImpact",
    category: "physical",
    evidence: ["flex", "impact"],
    when: (a) => bodyFlexes(a) && repeatedImpact(a),
    favors: "vacuum_infusion",
    excludes: "lamination",
    conditional: true,
    checks: ["flexFunction", "impact"],
  },
  {
    id: "flexAndVibration",
    category: "physical",
    evidence: ["flex", "environment"],
    when: (a) =>
      bodyFlexes(a) &&
      !repeatedImpact(a) &&
      a.environment.includes("vibration"),
    favors: "vacuum_infusion",
    excludes: "lamination",
    conditional: true,
    checks: ["flexFunction", "vibration"],
  },
  {
    id: "markedFlex",
    category: "physical",
    evidence: ["flex"],
    when: (a) =>
      bodyFlexes(a) &&
      !repeatedImpact(a) &&
      !a.environment.includes("vibration"),
    favors: "vacuum_infusion",
    excludes: "lamination",
    conditional: true,
    checks: ["flexFunction"],
  },
  {
    id: "independentLoad",
    category: "verification",
    evidence: ["load", "original"],
    when: (a) =>
      (a.load === "light" || a.load === "high") && hasIndependentGoal(a),
    engineering: true,
    checks: ["load", "mounts"],
  },
  {
    id: "lightLoad",
    category: "verification",
    evidence: ["load"],
    when: (a) => a.load === "unsure" || a.load === "light",
    conditional: true,
    checks: ["load"],
  },
  {
    id: "mountsOriginal",
    category: "production",
    evidence: ["mounts"],
    when: (a) => hasComplexMounts(a),
    favors: "lamination",
  },
  {
    id: "tightClearance",
    category: "verification",
    evidence: ["clearance"],
    when: (a) => a.clearance === "tight" || a.clearance === "unsure",
    conditional: true,
    checks: ["clearance"],
  },
  {
    id: "coatingSelected",
    category: "goal",
    evidence: ["original"],
    when: (a) => a.original === "coat",
    favors: "lamination",
  },
  {
    id: "visualGoal",
    category: "goal",
    evidence: ["purpose"],
    when: (a) => isAppearanceGoal(a),
    favors: "lamination",
  },
  {
    id: "preserveFeatures",
    category: "goal",
    evidence: ["priority"],
    when: (a) => a.priority === "original",
    favors: "lamination",
  },
  {
    id: "performanceDesign",
    category: "goal",
    evidence: ["purpose"],
    when: (a) => a.purpose.includes("performance"),
    engineering: true,
    checks: ["load"],
  },
  {
    id: "knownSurface",
    category: "production",
    evidence: ["flex", "material"],
    when: (a, v) =>
      a.flex === "rigid" &&
      (a.material === "rigidPlastic" || a.material === "composite") &&
      v.surface !== "incompatible",
    favors: "lamination",
  },
  {
    id: "budget",
    category: "economic",
    evidence: ["priority"],
    when: (a) => a.priority === "economy",
    favors: "lamination",
  },
  {
    id: "heatCheck",
    category: "verification",
    evidence: ["heat"],
    when: (a, v) =>
      (a.heat === "engine" || a.heat === "extreme" || a.heat === "unsure") &&
      v.thermal !== "neither",
    conditional: true,
    checks: ["heat"],
  },
  {
    id: "mildHeat",
    category: "verification",
    evidence: ["heat"],
    when: (a) => a.heat === "mild",
    checks: ["heat"],
  },
  {
    id: "flexCheck",
    category: "verification",
    evidence: ["flex"],
    when: (a) => a.flex === "unsure",
    conditional: true,
    checks: ["flex"],
  },
  {
    id: "impactCheck",
    category: "verification",
    evidence: ["impact"],
    when: (a) => (repeatedImpact(a) && !bodyFlexes(a)) || a.impact === "unsure",
    conditional: true,
    checks: ["impact"],
  },
  {
    id: "vibrationCheck",
    category: "verification",
    evidence: ["environment"],
    when: (a) => a.environment.includes("vibration"),
    conditional: true,
    checks: ["vibration"],
  },
  {
    id: "chemicalCheck",
    category: "verification",
    evidence: ["environment"],
    when: (a, v) =>
      a.environment.includes("chemicals") && v.chemical !== "neither",
    conditional: true,
    checks: ["chemical"],
  },
  {
    id: "surfaceCheck",
    category: "verification",
    evidence: ["material"],
    when: (a, v) =>
      !v.surface &&
      (a.material === "unsure" ||
        a.material === "other" ||
        a.material === "flexiblePlastic"),
    conditional: true,
    checks: ["surface"],
  },
  {
    id: "metalCheck",
    category: "verification",
    evidence: ["material"],
    when: (a) => a.material === "metal",
    conditional: true,
    checks: ["metal"],
  },
  {
    id: "unknownMounts",
    category: "verification",
    evidence: ["mounts"],
    when: (a) => a.mounts === "unsure",
    conditional: true,
    checks: ["mounts"],
  },
  {
    id: "limitedGain",
    category: "verification",
    evidence: ["weight"],
    when: (a) => a.weight === "limitGain",
    conditional: true,
    checks: ["weight"],
  },
  {
    id: "serviceLife",
    category: "verification",
    evidence: (a) =>
      a.purpose.includes("durability") ? ["purpose"] : ["priority"],
    when: (a) => a.purpose.includes("durability") || a.priority === "longevity",
    checks: ["serviceLife"],
  },
  {
    id: "uvCheck",
    category: "verification",
    evidence: ["environment"],
    when: (a) => a.environment.includes("sun"),
    checks: ["uv"],
  },
  {
    id: "moistureCheck",
    category: "verification",
    evidence: ["environment"],
    when: (a) => a.environment.includes("water"),
    checks: ["moisture"],
  },
  {
    id: "environmentCheck",
    category: "verification",
    evidence: ["environment"],
    when: (a) => a.environment.includes("unsure"),
    conditional: true,
    checks: ["environment"],
  },
  {
    id: "minimalIntervention",
    category: "tie",
    evidence: (a) => (a.original === "flexible" ? ["original"] : ["purpose"]),
    when: () => true,
    favors: "lamination",
  },
] as const satisfies readonly Rule[];

export type RuleId = (typeof methodRules)[number]["id"];
export type ActiveRule = Rule & { id: RuleId };

const categoryOrder: ReadonlyMap<RuleCategory, number> = new Map(
  ruleCategories.map((category, index) => [category, index]),
);

export function activeMethodRules(
  answers: MethodAnswers,
  verified: VerifiedPart,
): ActiveRule[] {
  const rules: readonly ActiveRule[] = methodRules;
  return rules
    .filter((rule) => rule.when(answers, verified))
    .sort(
      (first, second) =>
        categoryOrder.get(first.category)! -
        categoryOrder.get(second.category)!,
    );
}

import assert from "node:assert/strict";
import test from "node:test";
import {
  isCompleteMethodDraft,
  isExclusiveEnvironment,
  getMethodQuizQuestions,
  normalizeMethodDraft,
  methodQuizQuestions,
  toggleMultipleAnswer,
  type EnvironmentAnswer,
  type MethodQuestionName,
} from "../src/lib/method-quiz-content";
import {
  evaluateMethodDraft,
  getMethodRecommendation,
  type MethodAnswers,
  type MethodDraft,
  type MethodResult,
  type VerifiedPart,
} from "../src/lib/method-recommendation";

const baseline: MethodAnswers = {
  purpose: ["appearance"],
  load: "none",
  safety: "appearance",
  heat: "ambient",
  flex: "rigid",
  impact: "none",
  environment: ["none"],
  material: "rigidPlastic",
  original: "flexible",
  weight: "irrelevant",
  mounts: "simple",
  clearance: "enough",
  priority: "balance",
};

type Reason = MethodResult["primaryReason"]["id"];
type Check = MethodResult["requiredChecks"][number]["id"];
type Change = MethodResult["changeConditions"][number]["id"];
type Expected = {
  method: MethodResult["recommendedMethod"];
  primary?: Reason;
  supporting?: Reason[];
  conflicts?: Reason[];
  absent?: Reason[];
  checks?: Check[];
  changes?: Change[];
  status?: MethodResult["productionStatus"];
};

function scenario(
  id: string,
  answers: MethodDraft,
  expected: Expected,
  verified: VerifiedPart = {},
) {
  test(id, () => {
    const selected = { ...baseline, ...answers };
    const result = getMethodRecommendation(selected, "tr", verified);
    assert.equal(result.recommendedMethod, expected.method);
    if (expected.status) assert.equal(result.productionStatus, expected.status);
    if (expected.primary)
      assert.equal(result.primaryReason.id, expected.primary);
    const support = result.supportingReasons.map(({ id }) => id);
    const conflicts = result.conflictingFactors.map(({ id }) => id);
    const all = [result.primaryReason.id, ...support, ...conflicts];
    for (const reason of expected.supporting ?? [])
      assert.ok(support.includes(reason), reason);
    for (const reason of expected.conflicts ?? [])
      assert.ok(conflicts.includes(reason), reason);
    for (const reason of expected.absent ?? [])
      assert.ok(!all.includes(reason), reason);
    for (const check of expected.checks ?? [])
      assert.ok(
        result.requiredChecks.some(({ id }) => id === check),
        check,
      );
    for (const change of expected.changes ?? [])
      assert.ok(
        result.changeConditions.some(({ id }) => id === change),
        change,
      );
    checkEvidence(selected, result);
  });
}

scenario(
  "A01 decorative and rigid",
  {},
  {
    method: "lamination",
    primary: "visualGoal",
    supporting: ["knownSurface"],
    absent: ["performanceDesign"],
  },
);
scenario(
  "A02 combined cosmetic and durability goals",
  { purpose: ["appearance", "durability"] },
  {
    method: "lamination",
    primary: "visualGoal",
    checks: ["serviceLife"],
    absent: ["performanceDesign", "lessWeight"],
  },
);
scenario(
  "A03 decorative and complex mounts",
  { mounts: "complex" },
  {
    method: "lamination",
    primary: "visualGoal",
    supporting: ["mountsOriginal"],
  },
);
scenario(
  "A04 preserve the untouched original",
  { original: "retain" },
  {
    method: "vacuum_infusion",
    primary: "retainOriginal",
    conflicts: ["visualGoal"],
  },
);
scenario(
  "A05 visible face cannot become thicker",
  { clearance: "none" },
  {
    method: "vacuum_infusion",
    primary: "noClearance",
    status: "verification_required",
    changes: ["clearanceMore"],
  },
);
scenario(
  "A06 slight body flex prefers a separate part",
  { flex: "mild", priority: "economy" },
  {
    method: "vacuum_infusion",
    primary: "markedFlex",
    status: "verification_required",
    checks: ["flexFunction"],
    changes: ["flexLess"],
    conflicts: ["budget"],
  },
);
scenario(
  "A07 marked flex",
  { flex: "marked" },
  {
    method: "vacuum_infusion",
    primary: "markedFlex",
    status: "verification_required",
    checks: ["flexFunction"],
    changes: ["flexLess"],
  },
);

scenario(
  "B01 weight is the main goal",
  { purpose: ["weight"] },
  { method: "vacuum_infusion", primary: "lessWeight", checks: ["weight"] },
);
scenario(
  "B02 weight and complex rear mounts",
  { weight: "reduce", mounts: "complex" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    conflicts: ["mountsOriginal"],
    checks: ["mounts"],
  },
);
scenario(
  "B03 economical finish and weight is not important",
  { priority: "economy" },
  { method: "lamination", supporting: ["budget"], absent: ["limitedGain"] },
);
scenario(
  "B04 avoid additional weight for an appearance project",
  { weight: "limitGain" },
  {
    method: "lamination",
    status: "verification_required",
    supporting: ["limitedGain"],
    absent: ["lessWeight"],
    checks: ["weight"],
  },
);
scenario(
  "B05 coating request conflicts with lighter weight",
  { original: "coat", weight: "reduce" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    conflicts: ["coatingSelected"],
    changes: ["requirements"],
  },
);
scenario(
  "B06 performance and independent construction",
  { purpose: ["performance"], original: "replace" },
  {
    method: "vacuum_infusion",
    primary: "newPart",
    supporting: ["performanceDesign"],
  },
);
scenario(
  "B07 performance alone with exact mounts does not determine the method",
  { purpose: ["performance"], mounts: "exact" },
  {
    method: "lamination",
    supporting: ["performanceDesign"],
    status: "engineering_validation_required",
  },
);
scenario(
  "B08 independent part for continuous load",
  {
    load: "high",
    purpose: ["performance"],
    safety: "function",
    original: "replace",
  },
  {
    method: "vacuum_infusion",
    primary: "newPart",
    status: "engineering_validation_required",
    supporting: ["highLoad", "independentLoad"],
    checks: ["role", "load"],
  },
);

scenario(
  "C01 simple mounts and cosmetic use",
  {},
  { method: "lamination", primary: "visualGoal", absent: ["mountsOriginal"] },
);
scenario(
  "C02 complex mounts and cosmetic use",
  { mounts: "complex" },
  {
    method: "lamination",
    supporting: ["mountsOriginal"],
    absent: ["noClearance"],
  },
);
scenario(
  "C03 clips and sensitive fasteners",
  { mounts: "exact", original: "coat" },
  {
    method: "lamination",
    primary: "coatingSelected",
    supporting: ["mountsOriginal"],
  },
);
scenario(
  "C04 exact original geometry",
  { mounts: "exact", priority: "original" },
  { method: "lamination", supporting: ["mountsOriginal", "preserveFeatures"] },
);
scenario(
  "C05 independent part despite complex mounts",
  { mounts: "complex", original: "replace" },
  {
    method: "vacuum_infusion",
    primary: "newPart",
    conflicts: ["mountsOriginal"],
    checks: ["mounts"],
  },
);
scenario(
  "C06 complex mounts and external space",
  { mounts: "complex", clearance: "enough" },
  {
    method: "lamination",
    supporting: ["mountsOriginal"],
    absent: ["tightClearance", "noClearance"],
  },
);
scenario(
  "C07a complex mounts and tight but measurable space",
  { mounts: "complex", clearance: "tight" },
  {
    method: "lamination",
    supporting: ["mountsOriginal", "tightClearance"],
    status: "verification_required",
    changes: ["clearanceLess"],
  },
);
scenario(
  "C07b complex mounts and no space for added thickness",
  { mounts: "complex", clearance: "none" },
  {
    method: "vacuum_infusion",
    primary: "noClearance",
    conflicts: ["mountsOriginal"],
    changes: ["clearanceMore"],
  },
);
scenario(
  "C08 low weight with simple mounts",
  { weight: "minimum" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    absent: ["mountsOriginal"],
  },
);
scenario(
  "C09 unknown mounts and visual goal",
  { mounts: "unsure" },
  {
    method: "lamination",
    status: "verification_required",
    checks: ["mounts"],
    absent: ["mountsOriginal"],
  },
);

scenario(
  "D01 rigid decorative part",
  {},
  {
    method: "lamination",
    supporting: ["knownSurface"],
    absent: ["markedFlex", "flexCheck"],
  },
);
scenario(
  "D02 slight flex and rare minor impacts",
  { flex: "mild", impact: "rare" },
  {
    method: "vacuum_infusion",
    primary: "markedFlex",
    absent: ["flexAndImpact", "impactCheck"],
  },
);
scenario(
  "D03 noticeable flex and frequent impacts",
  { flex: "marked", impact: "frequent" },
  {
    method: "vacuum_infusion",
    primary: "flexAndImpact",
    checks: ["flexFunction", "impact"],
    absent: ["markedFlex"],
  },
);
scenario(
  "D04 noticeable flex and complex mounts",
  { flex: "marked", mounts: "complex" },
  {
    method: "vacuum_infusion",
    primary: "markedFlex",
    conflicts: ["mountsOriginal"],
  },
);
scenario(
  "D05 functional flexibility",
  { flex: "functional" },
  {
    method: "vacuum_infusion",
    primary: "functionalFlex",
    status: "engineering_validation_required",
    checks: ["flexFunction"],
  },
);
scenario(
  "D06 unknown flex",
  { flex: "unsure" },
  {
    method: "lamination",
    status: "verification_required",
    supporting: ["flexCheck"],
    absent: ["knownSurface"],
  },
);

scenario(
  "E01 no decorative impacts",
  {},
  { method: "lamination", absent: ["impactCheck", "impactAndLoad"] },
);
scenario(
  "E02 rare minor impacts on a rigid surface",
  { impact: "rare" },
  {
    method: "lamination",
    supporting: ["knownSurface"],
    absent: ["impactCheck"],
  },
);
scenario(
  "E03 frequent minor impacts on a rigid surface",
  { impact: "frequent" },
  {
    method: "lamination",
    status: "verification_required",
    supporting: ["impactCheck"],
    absent: ["flexAndImpact"],
  },
);
scenario(
  "E04 frequent impacts and noticeable flex",
  { flex: "marked", impact: "frequent", mounts: "complex" },
  {
    method: "vacuum_infusion",
    primary: "flexAndImpact",
    conflicts: ["mountsOriginal"],
    checks: ["impact"],
  },
);
scenario(
  "E05 strong impacts and required flexibility",
  { flex: "functional", impact: "strong" },
  {
    method: "vacuum_infusion",
    primary: "functionalFlex",
    status: "engineering_validation_required",
    checks: ["flexFunction", "impact"],
  },
);
scenario(
  "E06 strong impacts and continuous load",
  { load: "high", impact: "strong" },
  {
    method: "lamination",
    supporting: ["impactAndLoad", "highLoad"],
    status: "engineering_validation_required",
    checks: ["impact", "load"],
  },
);
scenario(
  "E07 unknown impact magnitude",
  { impact: "unsure" },
  { method: "lamination", supporting: ["impactCheck"], checks: ["impact"] },
);

scenario(
  "F01 ambient temperature",
  {},
  { method: "lamination", absent: ["heatCheck"] },
);
scenario(
  "F02 mild heat",
  { heat: "mild" },
  { method: "lamination", checks: ["heat"], absent: ["heatCheck"] },
);
scenario(
  "F03 engine heat and verified compatible base",
  { heat: "engine" },
  {
    method: "lamination",
    primary: "thermalLamination",
    status: "verification_required",
    checks: ["heat"],
  },
  { thermal: "lamination" },
);
scenario(
  "F04 engine heat and only independent system can be considered",
  { heat: "engine" },
  {
    method: "vacuum_infusion",
    primary: "thermalInfusion",
    status: "verification_required",
    checks: ["heat"],
  },
  { thermal: "vacuum_infusion" },
);
scenario(
  "F05 exhaust heat and appearance",
  { heat: "extreme" },
  {
    method: "lamination",
    supporting: ["heatCheck"],
    status: "verification_required",
    checks: ["heat"],
  },
);
scenario(
  "F06 exhaust heat and weight reduction",
  { heat: "extreme", weight: "reduce" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    supporting: ["heatCheck"],
    status: "verification_required",
  },
);
scenario(
  "F07 unknown temperature",
  { heat: "unsure" },
  {
    method: "lamination",
    status: "verification_required",
    supporting: ["heatCheck"],
    changes: ["temperatureChangesMethod"],
  },
);
scenario(
  "F08 heat and direct safety impact",
  { heat: "extreme", safety: "critical", original: "replace" },
  {
    method: "vacuum_infusion",
    primary: "newPart",
    supporting: ["criticalSafety", "heatCheck"],
    status: "engineering_validation_required",
    checks: ["heat", "role"],
  },
);

scenario(
  "G01 verified rigid plastic surface",
  {},
  { method: "lamination", supporting: ["knownSurface"] },
  { surface: "compatible" },
);
scenario(
  "G02 rigid plastic adhesion requires a check",
  {},
  { method: "lamination", supporting: ["knownSurface"], checks: ["surface"] },
);
scenario(
  "G03 tested unsuitable surface",
  {},
  {
    method: "vacuum_infusion",
    primary: "surfaceIncompatible",
    status: "verification_required",
    absent: ["knownSurface"],
  },
  { surface: "incompatible" },
);
scenario(
  "G04 flexible plastic and noticeable flex",
  { material: "flexiblePlastic", flex: "marked" },
  {
    method: "vacuum_infusion",
    primary: "markedFlex",
    checks: ["flexFunction"],
  },
);
scenario(
  "G05 decorative metal",
  { material: "metal" },
  {
    method: "lamination",
    status: "verification_required",
    checks: ["metal"],
    absent: ["knownSurface"],
  },
);
scenario(
  "G06 weight reduction on metal part",
  { material: "metal", weight: "reduce" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    status: "verification_required",
    checks: ["metal", "weight"],
  },
);
scenario(
  "G07 decorative composite surface",
  { material: "composite" },
  { method: "lamination", supporting: ["knownSurface"], checks: ["surface"] },
);
scenario(
  "G08 unknown material with complex mounts",
  { material: "unsure", mounts: "complex" },
  {
    method: "lamination",
    supporting: ["surfaceCheck", "mountsOriginal"],
    changes: ["surface"],
  },
);
scenario(
  "G09 unknown material with an independent lightweight part",
  { material: "unsure", original: "replace", weight: "reduce" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    status: "verification_required",
    supporting: ["newPart"],
    checks: ["originalMaterial"],
  },
);

scenario(
  "H01 sunlight",
  { environment: ["sun"] },
  { method: "lamination", checks: ["uv"], absent: ["heatCheck"] },
);
scenario(
  "H02 water and moisture",
  { environment: ["water"] },
  { method: "lamination", checks: ["moisture"] },
);
scenario(
  "H03 vibration on rigid decorative part",
  { environment: ["vibration"] },
  {
    method: "lamination",
    status: "verification_required",
    checks: ["vibration"],
    absent: ["flexAndVibration"],
  },
);
scenario(
  "H04 vibration with noticeable flex",
  { environment: ["vibration"], flex: "marked" },
  {
    method: "vacuum_infusion",
    primary: "flexAndVibration",
    checks: ["flexFunction", "vibration"],
  },
);
scenario(
  "H05 fuel or oil on a decorative part",
  { environment: ["chemicals"] },
  {
    method: "lamination",
    supporting: ["chemicalCheck"],
    status: "verification_required",
    checks: ["chemical"],
  },
);
scenario(
  "H06 chemical exposure with an independent part",
  { environment: ["chemicals"], original: "replace" },
  {
    method: "vacuum_infusion",
    primary: "newPart",
    supporting: ["chemicalCheck"],
    checks: ["chemical"],
  },
);
scenario(
  "H07 confirmed incompatible chemistry",
  { environment: ["chemicals"] },
  {
    method: "lamination",
    supporting: ["unsuitableChemical"],
    status: "unsuitable_under_current_conditions",
    checks: ["chemical"],
  },
  { chemical: "neither" },
);

scenario(
  "I01 economy and appearance",
  { priority: "economy" },
  { method: "lamination", supporting: ["budget"] },
);
scenario(
  "I02 economy and difficult rear mounts",
  { priority: "economy", mounts: "exact" },
  { method: "lamination", supporting: ["mountsOriginal", "budget"] },
);
scenario(
  "I03 economy cannot override preserving the untouched original",
  { priority: "economy", original: "retain" },
  {
    method: "vacuum_infusion",
    primary: "retainOriginal",
    conflicts: ["budget"],
  },
);
scenario(
  "I04 optimal solution and complex decorative mounts",
  { priority: "technical", mounts: "complex" },
  {
    method: "lamination",
    supporting: ["mountsOriginal"],
    absent: ["budget", "performanceDesign"],
  },
);
scenario(
  "I05 cosmetic work without budget preference",
  { priority: "technical" },
  { method: "lamination", primary: "visualGoal", absent: ["budget"] },
);
scenario(
  "I06 economy cannot override actual weight reduction",
  { priority: "economy", weight: "reduce" },
  { method: "vacuum_infusion", primary: "lessWeight", conflicts: ["budget"] },
);
scenario(
  "I07 economy cannot override safety",
  { priority: "economy", safety: "critical" },
  {
    method: "lamination",
    supporting: ["criticalSafety"],
    status: "engineering_validation_required",
    checks: ["role"],
  },
);

scenario(
  "J01 unknown material but decorative and rigid",
  { material: "unsure" },
  {
    method: "lamination",
    supporting: ["surfaceCheck"],
    absent: ["knownSurface"],
  },
);
scenario(
  "J02 unknown temperature and true weight reduction",
  { heat: "unsure", weight: "minimum" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    status: "verification_required",
    supporting: ["heatCheck"],
  },
);
scenario(
  "J03 unknown flex and complex mounts",
  { flex: "unsure", mounts: "complex" },
  {
    method: "lamination",
    supporting: ["flexCheck", "mountsOriginal"],
    changes: ["flexMore"],
  },
);
scenario(
  "J04 coating preference conflicts with significant flex",
  { original: "coat", flex: "marked" },
  {
    method: "vacuum_infusion",
    primary: "markedFlex",
    conflicts: ["coatingSelected"],
  },
);
scenario(
  "J05 budget and new part",
  { original: "replace", priority: "economy" },
  { method: "vacuum_infusion", primary: "newPart", conflicts: ["budget"] },
);
scenario(
  "J06 preserving the original intact over a surface-first preference",
  { original: "retain", priority: "original" },
  {
    method: "vacuum_infusion",
    primary: "retainOriginal",
    conflicts: ["preserveFeatures"],
  },
);
scenario(
  "J07 visual tie takes the less invasive path",
  {},
  {
    method: "lamination",
    primary: "visualGoal",
    absent: ["markedFlex", "performanceDesign"],
  },
);
scenario(
  "J08 both independent construction and low weight",
  { original: "replace", weight: "reduce" },
  { method: "vacuum_infusion", primary: "lessWeight", supporting: ["newPart"] },
);
const unknowns: MethodDraft = {
  load: "unsure",
  heat: "unsure",
  flex: "unsure",
  impact: "unsure",
  environment: ["unsure"],
  material: "unsure",
  mounts: "unsure",
  clearance: "unsure",
};
scenario(
  "J09 unknown technical details with visual goal and known safety",
  unknowns,
  {
    method: "lamination",
    status: "verification_required",
    checks: ["load", "surface", "heat", "flex"],
    absent: ["unknownSafety"],
  },
);
scenario(
  "J10 unknown properties with independent goal and known safety",
  { ...unknowns, original: "replace" },
  {
    method: "vacuum_infusion",
    primary: "newPart",
    status: "verification_required",
    checks: ["heat", "mounts"],
    absent: ["knownSurface"],
  },
);
scenario(
  "J11 load and safety both unknown",
  { ...unknowns, safety: "unsure" },
  {
    method: "lamination",
    supporting: ["unknownSafety"],
    status: "verification_required",
    checks: ["role", "load"],
  },
);
scenario(
  "J12 cosmetic tie at low risk",
  { original: "flexible", priority: "balance" },
  { method: "lamination", primary: "visualGoal", supporting: ["knownSurface"] },
);

scenario(
  "combined: slight body flex, complex mounting, vibration and economy",
  {
    flex: "mild",
    mounts: "complex",
    environment: ["vibration", "sun"],
    priority: "economy",
  },
  {
    method: "vacuum_infusion",
    primary: "flexAndVibration",
    conflicts: ["mountsOriginal", "budget"],
    checks: ["vibration", "uv"],
  },
);

scenario(
  "combined: frequent impacts dominate cosmetic goals and complex mounts",
  {
    mounts: "complex",
    flex: "marked",
    impact: "frequent",
    priority: "economy",
  },
  {
    method: "vacuum_infusion",
    primary: "flexAndImpact",
    conflicts: ["mountsOriginal", "budget"],
  },
);

scenario(
  "combined: preserve original, reduce weight, check extreme heat and rebuild mounts",
  {
    mounts: "complex",
    heat: "extreme",
    weight: "minimum",
    original: "retain",
  },
  {
    method: "vacuum_infusion",
    primary: "retainOriginal",
    supporting: ["lessWeight", "heatCheck"],
    conflicts: ["mountsOriginal"],
    status: "verification_required",
    checks: ["heat", "mounts", "weight"],
  },
);

scenario(
  "combined: strict independent design and high safety risk",
  {
    safety: "critical",
    heat: "extreme",
    flex: "functional",
    mounts: "complex",
    clearance: "none",
    weight: "minimum",
    priority: "economy",
    original: "retain",
  },
  {
    method: "vacuum_infusion",
    primary: "retainOriginal",
    supporting: ["criticalSafety", "functionalFlex", "lessWeight"],
    conflicts: ["mountsOriginal"],
    status: "engineering_validation_required",
    absent: ["noClearance"],
  },
);

scenario(
  "incompatible requirements keep the method but block production",
  { original: "coat", weight: "reduce" },
  {
    method: "vacuum_infusion",
    primary: "lessWeight",
    conflicts: ["useOriginal"],
    status: "unsuitable_under_current_conditions",
    checks: ["fitRequirements"],
  },
  { mustUseOriginal: true },
);

function checkEvidence(answers: MethodAnswers, result: MethodResult) {
  assert.ok(result.primaryReason.title && result.primaryReason.detail);
  assert.ok(result.alternativeExplanation.trim());
  assert.ok(result.finalConclusion.trim());
  const reasons = [
    result.primaryReason,
    ...result.supportingReasons,
    ...result.conflictingFactors,
  ];
  assert.equal(new Set(reasons.map(({ id }) => id)).size, reasons.length);
  for (const reason of reasons) {
    for (const fact of reason.evidence) {
      const selected = answers[fact.question];
      const values: readonly string[] =
        typeof selected === "string" ? [selected] : (selected ?? []);
      assert.ok(
        fact.answers.every((value) => values.includes(value)),
        reason.id,
      );
    }
  }
  assert.ok(
    ["lamination", "vacuum_infusion"].includes(result.recommendedMethod),
  );
  if (
    answers.safety === "critical" ||
    answers.flex === "functional" ||
    answers.load === "high"
  ) {
    assert.notEqual(result.productionStatus, "preliminary");
    assert.notEqual(result.productionStatus, "verification_required");
  }
  if (result.recommendedMethod === "lamination") {
    assert.notEqual(answers.weight, "reduce");
    assert.notEqual(answers.weight, "minimum");
    assert.notEqual(answers.original, "retain");
    assert.notEqual(answers.original, "replace");
    assert.ok(!["mild", "marked", "functional"].includes(answers.flex));
    assert.ok(!answers.purpose.includes("weight"));
  }
  if (normalizeMethodDraft(answers).clearance === undefined)
    assert.ok(
      !reasons.some((reason) =>
        reason.evidence.some((fact) => fact.question === "clearance"),
      ),
    );
}

test("incomplete or invalid drafts are never submitted to the recommendation engine", () => {
  for (const { name } of methodQuizQuestions) {
    const draft = { ...baseline };
    Reflect.deleteProperty(draft, name);
    assert.equal(evaluateMethodDraft(draft, "tr"), null, name);
  }
  for (const environment of [
    [],
    ["none", "sun"],
    ["sun", "sun"],
    ["unsure", "none"],
  ] as const)
    assert.equal(isCompleteMethodDraft({ ...baseline, environment }), false);
  assert.deepEqual(toggleMultipleAnswer(["sun", "water"], "unsure"), [
    "unsure",
  ]);
  assert.deepEqual(toggleMultipleAnswer(["none"], "vibration"), ["vibration"]);
  assert.deepEqual(toggleMultipleAnswer(["sun", "water"], "sun"), ["water"]);
  assert.deepEqual(toggleMultipleAnswer(["sun"], "sun"), []);
  const changed = { ...baseline, clearance: "none" } as const;
  assert.equal(
    evaluateMethodDraft(baseline, "tr")?.recommendedMethod,
    "lamination",
  );
  assert.equal(
    evaluateMethodDraft(changed, "tr")?.recommendedMethod,
    "vacuum_infusion",
  );
});

test("all locales have full reasoning for every recommendation", () => {
  for (const lang of ["tr", "en", "ru"] as const) {
    for (const answers of [
      baseline,
      { ...baseline, heat: "unsure", original: "replace" },
      { ...baseline, safety: "critical" },
    ] as const) {
      const result = getMethodRecommendation(answers, lang);
      checkEvidence(answers, result);
      assert.ok(
        result.introduction && result.requiredChecks.every(({ text }) => text),
      );
    }
  }
});

test("generated coverage exercises every pair and triple of valid choices plus 10,000 broad samples", () => {
  const keys = methodQuizQuestions.map(({ name }) => name);
  const domains = methodQuizQuestions.map(({ name, options }) => {
    const values = Object.keys(options);
    if (name === "purpose")
      return Array.from({ length: 15 }, (_entry, index) =>
        values.filter((_value, bit) => (index + 1) & (1 << bit)),
      );
    if (name !== "environment") return values;
    const exclusive: string[] = values.filter((value) =>
      isExclusiveEnvironment(value as EnvironmentAnswer),
    );
    const tangible = values.filter((value) => !exclusive.includes(value));
    return [
      ...exclusive.map((value) => [value]),
      ...Array.from({ length: (1 << tangible.length) - 1 }, (_, index) =>
        tangible.filter((_value, bit) => (index + 1) & (1 << bit)),
      ),
    ];
  });
  let seed = 83915;
  const random = (max: number) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 2 ** 32) * max);
  };
  const createSample = () =>
    Object.fromEntries(
      keys.map((name, index) => [
        name,
        domains[index][random(domains[index].length)],
      ]),
    ) as Record<MethodQuestionName, string | string[]>;
  let count = 0;
  const verify = (sample: ReturnType<typeof createSample>) => {
    const answers = sample as MethodAnswers;
    const result = getMethodRecommendation(answers);
    checkEvidence(answers, result);
    if (++count % 89 === 0)
      assert.deepEqual(getMethodRecommendation(answers), result);
  };
  for (let first = 0; first < keys.length - 2; first++) {
    for (let second = first + 1; second < keys.length - 1; second++) {
      for (let third = second + 1; third < keys.length; third++) {
        for (const a of domains[first])
          for (const b of domains[second])
            for (const c of domains[third]) {
              verify({
                ...createSample(),
                [keys[first]]: a,
                [keys[second]]: b,
                [keys[third]]: c,
              });
            }
      }
    }
  }
  for (let i = 0; i < 10000; i++) verify(createSample());
  assert.ok(count > 55000, `checked ${count} combinations`);
});

test("the flow skips only coating clearance when the body flexes or an independent part is requested", () => {
  const draft = { ...baseline, original: "replace" as const };
  const stable = getMethodQuizQuestions(baseline).map(({ name }) => name);
  assert.equal(stable.length, 13);
  for (const changed of [draft, { ...baseline, flex: "mild" as const }]) {
    assert.deepEqual(
      getMethodQuizQuestions(changed).map(({ name }) => name),
      stable.filter((name) => name !== "clearance"),
    );
    const sanitized = normalizeMethodDraft(changed);
    assert.equal(sanitized.clearance, undefined);
    assert.ok(evaluateMethodDraft(sanitized, "tr"));
    const restored = {
      ...sanitized,
      original: "flexible",
      flex: "rigid",
    } as const;
    assert.equal(getMethodQuizQuestions(restored).length, 13);
    assert.equal(evaluateMethodDraft(restored, "tr"), null);
  }
  assert.deepEqual(toggleMultipleAnswer(["appearance"], "weight"), [
    "appearance",
    "weight",
  ]);
});

scenario(
  "verified excessive heat never becomes a production approval",
  { heat: "extreme", original: "replace", safety: "critical" },
  {
    method: "vacuum_infusion",
    status: "unsuitable_under_current_conditions",
    supporting: ["criticalSafety", "unsuitableHeat"],
    checks: ["heat"],
  },
  { thermal: "neither" },
);

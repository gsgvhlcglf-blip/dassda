import type { Lang } from "./types";
import {
  isCompleteMethodDraft,
  prefersSeparatePart,
  type PurposeAnswer,
  type MethodAnswers,
  type MethodDraft,
  type EnvironmentAnswer,
  type MethodQuestionName,
  type QuizCopy,
} from "./method-quiz-content";
import {
  activeMethodRules,
  type ActiveRule,
  type CheckId,
  type Method,
  type RuleId,
  type VerifiedPart,
} from "./method-quiz-rules";
import {
  alternativeCopy,
  assessmentCopy,
  changeCopy,
  checkCopy,
  conclusionCopy,
  inQuizLanguage,
  introductoryCopy,
  nextCheckCopy,
  reasonCopy,
  type ChangeId,
} from "./method-quiz-explanations";

export type { MethodAnswers, MethodDraft, VerifiedPart };

type ReasonId = RuleId;
export type MethodReason = {
  id: ReasonId;
  title: string;
  detail: string;
  evidence: { question: MethodQuestionName; answers: readonly string[] }[];
};

export type MethodResult = {
  recommendedMethod: Method;
  productionStatus: ProductionStatus;
  alternative: Method;
  introduction: string;
  primaryReason: MethodReason;
  supportingReasons: MethodReason[];
  conflictingFactors: MethodReason[];
  alternativeExplanation: string;
  requiredChecks: { id: CheckId; text: string }[];
  changeConditions: { id: ChangeId; text: string }[];
  finalConclusion: string;
};

export type ProductionStatus =
  | "preliminary"
  | "verification_required"
  | "engineering_validation_required"
  | "unsuitable_under_current_conditions";

type Decision = {
  recommendation: Method;
  primary: ActiveRule;
  active: ActiveRule[];
  productionStatus: ProductionStatus;
};

function decide(answers: MethodAnswers, verified: VerifiedPart): Decision {
  const active = activeMethodRules(answers, verified);
  const infusion = active.find(
    (rule) =>
      rule.favors === "vacuum_infusion" && rule.excludes === "lamination",
  );
  // The fallback rule always offers lamination. Method preference and feasibility are separate.
  const primary =
    infusion ?? active.find((rule) => rule.favors === "lamination")!;
  const recommendation = primary.favors!;
  const unsuitable = active.some(
    (rule) =>
      rule.blocksProduction ||
      (rule.excludes === recommendation && rule.favors !== recommendation),
  );
  const productionStatus = unsuitable
    ? "unsuitable_under_current_conditions"
    : active.some((rule) => rule.engineering)
      ? "engineering_validation_required"
      : active.some((rule) => rule.conditional) ||
          (recommendation === "vacuum_infusion" && answers.mounts === "exact")
        ? "verification_required"
        : "preliminary";
  return { recommendation, primary, active, productionStatus };
}

type Change = {
  id: ChangeId;
  when: (
    answers: MethodAnswers,
    verified: VerifiedPart,
    result: Method,
  ) => boolean;
  answers?: Partial<MethodAnswers>;
  verified?: VerifiedPart;
};

const changes: readonly Change[] = [
  {
    id: "clearanceLess",
    when: (a, _v, r) =>
      r === "lamination" &&
      (a.clearance === "tight" || a.clearance === "unsure"),
    answers: { clearance: "none" },
  },
  {
    id: "clearanceMore",
    when: (a, _v, r) => r !== "lamination" && a.clearance === "none",
    answers: { clearance: "enough" },
  },
  {
    id: "flexMore",
    when: (a, _v, r) => r === "lamination" && a.flex === "unsure",
    answers: { flex: "marked" },
  },
  {
    id: "flexLess",
    when: (a, _v, r) =>
      r === "vacuum_infusion" &&
      ["mild", "marked", "functional"].includes(a.flex),
    answers: { flex: "rigid" },
    verified: { surface: "compatible" },
  },
  {
    id: "temperatureChangesMethod",
    when: (a, v, r) =>
      r === "lamination" &&
      !v.thermal &&
      (a.heat === "engine" || a.heat === "unsure"),
    verified: { thermal: "vacuum_infusion" },
  },
  {
    id: "surface",
    when: (a, v, r) =>
      r === "lamination" &&
      !v.surface &&
      (a.material === "unsure" ||
        a.material === "other" ||
        a.material === "flexiblePlastic"),
    verified: { surface: "incompatible" },
  },
];

function reason(
  id: ReasonId,
  questions: readonly MethodQuestionName[],
  answers: MethodAnswers,
  lang: Lang,
): MethodReason {
  const copy = reasonCopy[id];
  const environmentEvidence: Partial<Record<ReasonId, EnvironmentAnswer>> = {
    chemicalCheck: "chemicals",
    unsuitableChemical: "chemicals",
    flexAndVibration: "vibration",
    vibrationCheck: "vibration",
    uvCheck: "sun",
    moistureCheck: "water",
    environmentCheck: "unsure",
  };
  return {
    id,
    title: inQuizLanguage(copy.title, lang),
    detail: inQuizLanguage(copy.detail, lang),
    evidence: [...new Set(questions)].flatMap((question) => {
      if (answers[question] === undefined) return [];
      const purposeEvidence: Partial<Record<ReasonId, PurposeAnswer>> = {
        visualGoal: "appearance",
        lessWeight: "weight",
        performanceDesign: "performance",
        serviceLife: "durability",
      };
      const selected = answers[question];
      const relevant =
        question === "environment" ? environmentEvidence[id] : undefined;
      const relevantPurpose =
        question === "purpose" ? purposeEvidence[id] : undefined;
      const values =
        typeof selected === "string" ? [selected] : (selected ?? []);
      const matched = values.filter(
        (value) =>
          (!relevant || value === relevant) &&
          (!relevantPurpose || value === relevantPurpose),
      );
      return matched.length ? [{ question, answers: matched }] : [];
    }),
  };
}

const evidenceFor = (rule: ActiveRule, answers: MethodAnswers) =>
  typeof rule.evidence === "function" ? rule.evidence(answers) : rule.evidence;

const decisiveCaveats = new Set<RuleId>([
  "heatCheck",
  "unknownSafety",
  "tightClearance",
  "impactCheck",
  "flexCheck",
  "limitedGain",
  "uncertainRole",
  "lightLoad",
  "chemicalCheck",
  "surfaceCheck",
]);

const alternativeFactors = new Set<RuleId>([
  "mountsOriginal",
  "coatingSelected",
  "preserveFeatures",
  "visualGoal",
  "budget",
  "thermalLamination",
  "thermalInfusion",
  "performanceDesign",
]);

const alternativeReason: Partial<Record<ReasonId, QuizCopy>> = {
  lessWeight: [
    "Ağırlık hedefin için ağırlığını mevcut gövdeden bağımsız tasarlayabildiğimiz yeni parçayı önceliklendiriyoruz.",
    "For your weight goal, we prioritise a separate part whose weight we can design independently of the original body.",
    "Для цели по весу мы отдаём приоритет отдельной детали, вес которой проектируем независимо от исходного корпуса.",
  ],
  retainOriginal: [
    "Orijinali değiştirmeden saklamak istediğin için ayrı bir parça üretmeyi önceliklendiriyoruz.",
    "We prioritise making a separate part because you want to keep the original untouched.",
    "Мы отдаём приоритет отдельной детали, поскольку вы хотите сохранить оригинал без изменений.",
  ],
  newPart: [
    "İstediğin sonuç bağımsız bir parça olduğu için mevcut parçanın yüzeyini dönüştürme yaklaşımını ikinci planda tutuyoruz.",
    "Because your goal is a standalone part, we give priority to making one separately.",
    "Поскольку вам нужна отдельная деталь, мы отдаём приоритет её самостоятельному изготовлению.",
  ],
  noClearance: [
    "Bu parçada mevcut dış ölçüleri koruman önemli. Bu nedenle yüzeye katman eklemeden bağımsız bir parça üretmeyi önceliklendiriyoruz.",
    "For this part, retaining the available outer dimensions matters. We prioritise a separate body that does not add a layer to the existing face.",
    "Для этой детали важны исходные наружные размеры. Мы отдаём приоритет отдельному корпусу без дополнительного слоя на поверхности оригинала.",
  ],
  flexAndImpact: [
    "Belirttiğin hareket ve darbeler için esnekliği ve dayanımı bağımsız tasarımda ele almayı önceliklendiriyoruz.",
    "For the movement and impacts you described, we prioritise designing flexibility and strength into a standalone part.",
    "С учётом указанных движения и ударов мы отдаём приоритет отдельной конструкции с нужной гибкостью и прочностью.",
  ],
  flexAndVibration: [
    "Gövdenin hareketi ve titreşim koşulları doğrultusunda bağımsız bir yapı tasarlamayı önceliklendiriyoruz.",
    "Given the body’s movement and vibration, we prioritise designing a standalone structure.",
    "С учётом движения корпуса и вибрации мы отдаём приоритет отдельной конструкции.",
  ],
  markedFlex: [
    "Görünen gövde kullanımda esnediği için bu hareketi bağımsız bir parçanın tasarımında karşılamayı önceliklendiriyoruz.",
    "Because the visible body flexes in use, we prioritise accommodating that movement in a separate design.",
    "Поскольку видимый корпус прогибается при использовании, мы отдаём приоритет отдельной конструкции с учётом этого движения.",
  ],
  mountsOriginal: [
    "Senin beklentin, mevcut ayakları, klipsleri ve vida yuvalarını yerinde tutarak karşılanabiliyor. Bu yüzden mevcut gövdeyi kullanmayı öneriyoruz.",
    "We can meet your goal while retaining the original tabs, clips and screw holes, so we recommend using the existing body.",
    "Вашу цель можно выполнить, сохранив исходные крепления, поэтому мы рекомендуем использовать имеющийся корпус.",
  ],
  visualGoal: [
    "Görünüm hedefini mevcut parçada karşılayabildiğimiz için ayrı bir gövde üretmeyi önceliklendirmiyoruz.",
    "We can achieve your appearance goal on the existing part, so a separate body is secondary for this brief.",
    "Мы можем получить нужный вид на исходной детали, поэтому отдельный корпус здесь вторичен.",
  ],
  budget: [
    "İhtiyacını mevcut gövde üzerinden karşılayan kapsamı önceliklendiriyoruz.",
    "We prioritise work on the existing body because that scope can meet your needs.",
    "Мы отдаём приоритет работе на исходном корпусе, поскольку этот объём отвечает вашей задаче.",
  ],
};

function checksFor(decision: Decision): CheckId[] {
  const { active, recommendation } = decision;
  const relevant = active.filter(
    (rule) =>
      !rule.favors ||
      rule.favors === recommendation ||
      rule.category === "physical",
  );
  const checks = relevant
    .flatMap((rule) => rule.checks ?? [])
    .map((check) => {
      if (recommendation === "vacuum_infusion" && check === "flex")
        return "flexFunction";
      if (recommendation === "vacuum_infusion" && check === "surface")
        return "originalMaterial";
      return check;
    });
  if (recommendation === "vacuum_infusion") {
    checks.push("mould", "mounts");
  } else if (recommendation === "lamination" && !checks.includes("surface")) {
    checks.push("surface");
  }
  if (
    decision.productionStatus === "unsuitable_under_current_conditions" &&
    active.some((rule) => rule.excludes === recommendation)
  )
    checks.push("fitRequirements");
  return [...new Set(checks)];
}

function getChangeIds(
  answers: MethodAnswers,
  verified: VerifiedPart,
  decision: Decision,
): ChangeId[] {
  const { recommendation } = decision;
  const ids = changes
    .filter(
      (change) =>
        change.when(answers, verified, recommendation) &&
        decide(
          { ...answers, ...change.answers },
          { ...verified, ...change.verified },
        ).recommendation !== recommendation,
    )
    .map(({ id }) => id);

  if (
    recommendation === "vacuum_infusion" &&
    decision.active.some(
      (rule) =>
        rule.id === "newPart" ||
        rule.id === "lessWeight" ||
        rule.id === "retainOriginal",
    ) &&
    decide(
      {
        ...answers,
        original: "flexible",
        weight: "irrelevant",
        purpose: answers.purpose.filter((purpose) => purpose !== "weight"),
      },
      verified,
    ).recommendation === "lamination"
  )
    ids.push("requirements");

  return ids;
}

export function getMethodRecommendation(
  answers: MethodAnswers,
  lang: Lang = "tr",
  verified: VerifiedPart = {},
): MethodResult {
  if (prefersSeparatePart(answers))
    answers = { ...answers, clearance: undefined };
  const decision = decide(answers, verified);
  const { recommendation, productionStatus, active, primary } = decision;
  const alternative =
    recommendation === "lamination" ? "vacuum_infusion" : "lamination";
  const primaryId = primary.id;
  const toReason = (rule: ActiveRule) =>
    reason(rule.id, evidenceFor(rule, answers), answers, lang);
  const primaryReason = toReason(primary);
  const supportingRules = active.filter(
    (rule) =>
      rule !== primary &&
      rule.category !== "tie" &&
      (rule.favors === recommendation ||
        (!rule.favors &&
          (rule.engineering ||
            rule.blocksProduction ||
            decisiveCaveats.has(rule.id)))),
  );
  const conflictingRules = active.filter(
    (rule) =>
      rule.favors === alternative &&
      (rule.excludes === recommendation || alternativeFactors.has(rule.id)),
  );
  const conditional = productionStatus !== "preliminary";
  const conclusionKey =
    recommendation === "lamination" && conditional
      ? "laminationConditional"
      : recommendation === "vacuum_infusion" && conditional
        ? "infusionConditional"
        : recommendation;

  const requiredChecks = checksFor(decision);
  const nextStepId =
    primary.checks?.[0] ?? (conditional ? requiredChecks[0] : undefined);
  const nextStep = nextStepId && nextCheckCopy[nextStepId];
  const finalConclusion = [
    inQuizLanguage(conclusionCopy[conclusionKey], lang),
    nextStep && inQuizLanguage(nextStep, lang),
  ]
    .filter(Boolean)
    .join(" ");

  const tradeoff =
    alternativeReason[primaryId] ??
    (alternative === "vacuum_infusion"
      ? alternativeCopy.infusionTradeoff
      : alternativeCopy.laminationTradeoff);
  const alternativeExplanation = [
    inQuizLanguage(alternativeCopy[alternative], lang),
    inQuizLanguage(tradeoff, lang),
  ].join(" ");

  return {
    recommendedMethod: recommendation,
    productionStatus,
    alternative,
    introduction: inQuizLanguage(
      assessmentCopy[primaryId] ?? introductoryCopy[recommendation],
      lang,
    ),
    primaryReason,
    supportingReasons: supportingRules.map(toReason),
    conflictingFactors: conflictingRules.map(toReason),
    alternativeExplanation,
    requiredChecks: requiredChecks.map((id) => ({
      id,
      text: inQuizLanguage(checkCopy[id], lang),
    })),
    changeConditions: getChangeIds(answers, verified, decision).map((id) => ({
      id,
      text: inQuizLanguage(changeCopy[id], lang),
    })),
    finalConclusion,
  };
}

export function evaluateMethodDraft(
  draft: MethodDraft,
  lang: Lang,
): MethodResult | null {
  return isCompleteMethodDraft(draft)
    ? getMethodRecommendation(draft, lang)
    : null;
}

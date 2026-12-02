import type { Lang } from "./types";
import {
  isCompleteMethodDraft,
  methodQuizQuestions,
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
  type Recommendation,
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

type ReasonId = RuleId | "incompatibleRequirements";
export type MethodReason = {
  id: ReasonId;
  title: string;
  detail: string;
  evidence: { question: MethodQuestionName; answers: readonly string[] }[];
};

export type MethodResult = {
  recommendation: Recommendation;
  recommendationStatus: "preliminary" | "conditional" | "preserveOriginal";
  alternative: Method | "both";
  introduction: string;
  primaryReason: MethodReason;
  supportingReasons: MethodReason[];
  conflictingFactors: MethodReason[];
  alternativeExplanation: string;
  requiredChecks: { id: CheckId; text: string }[];
  changeConditions: { id: ChangeId; text: string }[];
  finalConclusion: string;
};

type Decision = {
  recommendation: Recommendation;
  primary: ActiveRule | null;
  active: ActiveRule[];
};

const methods: readonly Method[] = ["lamination", "infusion"];

function decide(answers: MethodAnswers, verified: VerifiedPart): Decision {
  const active = activeMethodRules(answers, verified);
  const safetyStop = active.find((rule) => rule.preserve);
  if (safetyStop)
    return { recommendation: "preserveOriginal", primary: safetyStop, active };

  const available = methods.filter(
    (method) => !active.some((rule) => rule.excludes === method),
  );
  if (!available.length)
    return { recommendation: "preserveOriginal", primary: null, active };

  const primary = active.find(
    (rule) => rule.favors && available.includes(rule.favors),
  );
  return {
    recommendation: primary?.favors ?? available[0],
    primary: primary ?? null,
    active,
  };
}

type Change = {
  id: ChangeId;
  when: (
    answers: MethodAnswers,
    verified: VerifiedPart,
    result: Recommendation,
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
    when: (a, _v, r) =>
      r === "lamination" && (a.flex === "mild" || a.flex === "unsure"),
    answers: { flex: "marked" },
  },
  {
    id: "flexLess",
    when: (a, _v, r) => r === "infusion" && a.flex === "marked",
    answers: { flex: "rigid" },
    verified: { surface: "compatible" },
  },
  {
    id: "functionalDesign",
    when: (a) => a.flex === "functional",
    answers: { flex: "marked" },
  },
  {
    id: "role",
    when: (a, _v, r) => r === "preserveOriginal" && a.safety !== "appearance",
    answers: { safety: "appearance", load: "none" },
  },
  {
    id: "criticalRole",
    when: (a, _v, r) => r !== "preserveOriginal" && a.safety !== "appearance",
    answers: { safety: "critical" },
  },
  {
    id: "impacts",
    when: (a, _v, r) => r === "preserveOriginal" && a.impact === "strong",
    answers: { impact: "rare" },
  },
  {
    id: "cooling",
    when: (a, v, r) =>
      r === "preserveOriginal" &&
      (a.heat === "extreme" || v.thermal === "neither"),
    verified: { thermal: "both" },
  },
  {
    id: "hotter",
    when: (a, _v, r) =>
      r !== "preserveOriginal" && a.heat !== "ambient" && a.heat !== "mild",
    verified: { thermal: "neither" },
  },
  {
    id: "temperatureChangesMethod",
    when: (a, v, r) =>
      r === "lamination" &&
      !v.thermal &&
      (a.heat === "engine" || a.heat === "unsure"),
    verified: { thermal: "infusion" },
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
  {
    id: "chemicals",
    when: (a, _v, r) =>
      r !== "preserveOriginal" && a.environment.includes("chemicals"),
    verified: { chemical: "neither" },
  },
  {
    id: "chemicalCompatible",
    when: (_a, v) => v.chemical === "neither",
    verified: { chemical: undefined },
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
    evidence: [...new Set(questions)].map((question) => {
      const selected = answers[question];
      const relevant =
        question === "environment" ? environmentEvidence[id] : undefined;
      return {
        question,
        answers:
          typeof selected === "string"
            ? [selected]
            : selected.filter((value) => !relevant || value === relevant),
      };
    }),
  };
}

const evidenceFor = (rule: ActiveRule, answers: MethodAnswers) =>
  typeof rule.evidence === "function" ? rule.evidence(answers) : rule.evidence;

const decisiveCaveats = new Set<RuleId>([
  "heatCheck",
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
  "loadedPerformance",
  "performanceDesign",
]);

const alternativeReason: Partial<Record<ReasonId, QuizCopy>> = {
  lessWeight: [
    "Mevcut parçaya malzeme eklemek, ağırlığı azaltma hedefini karşılamaz.",
    "Adding material to the existing part does not meet the weight reduction goal.",
    "Добавление материала к имеющейся детали не снижает её вес.",
  ],
  retainOriginal: [
    "Karbonu doğrudan orijinale uygulamak, parçayı değiştirmeden saklama şartıyla uyuşmaz.",
    "Applying carbon to the original conflicts with keeping it untouched.",
    "Покрытие оригинала противоречит требованию сохранить его без изменений.",
  ],
  newPart: [
    "Yüzeyi kaplamak istediğin bağımsız parçayı üretmez.",
    "A surface coating cannot provide the separate part you want.",
    "Покрытие не создаёт нужную вам отдельную деталь.",
  ],
  noClearance: [
    "Bu parçada laminasyonun ilave dış kalınlığı montajı engelleyebilir.",
    "The extra thickness of a carbon skin may prevent this part from fitting.",
    "Дополнительная толщина покрытия может помешать установке детали.",
  ],
  flexAndImpact: [
    "Esneme ve tekrarlanan darbeler kaplamanın yüzeyde kalmasını zorlaştırabilir.",
    "Flex and recurring impacts increase the risk of coating damage.",
    "Прогиб и повторные удары повышают риск повреждения покрытия.",
  ],
  flexAndVibration: [
    "Esneme ile titreşim bir arada olduğunda kaplamanın kenarları ve yüzeyi daha çok zorlanabilir.",
    "Flex combined with vibration can put more stress on coating edges and the finish.",
    "Прогиб вместе с вибрацией повышает нагрузку на края и поверхность покрытия.",
  ],
  markedFlex: [
    "Belirgin esneme, karbon kaplamanın çatlamasına veya ayrılmasına yol açabilir.",
    "Noticeable flex can crack or lift a carbon coating.",
    "Заметный прогиб может вызывать растрескивание или отслоение покрытия.",
  ],
  highLoad: [
    "Kaplama tek başına parça için gerekli taşıma kapasitesini sağlamaz.",
    "A surface coating does not establish the required load capacity.",
    "Покрытие не подтверждает требуемую несущую способность.",
  ],
  appearancePerformance: [
    "Tarif ettiğin montajı korumak için yeni bir parça ve bağlantılar üretmek şu aşamada ek iş getiriyor.",
    "Making a separate part and reproducing the mounts adds work for the fit you described.",
    "Изготовление отдельной детали и креплений добавит работу при заданной посадке.",
  ],
  mountsOriginal: [
    "Burada mevcut arka ayakları, klipsleri ve vida yuvalarını yeniden üretmeden korumak daha mantıklı.",
    "Keeping the existing rear mounting features without reproducing them makes more sense here.",
    "Здесь разумнее сохранить задние крепления без их повторного изготовления.",
  ],
  visualGoal: [
    "İstediğin görünümü mevcut parçada elde edebildiğimiz için ayrı bir gövde üretmeye gerek görünmüyor.",
    "The original part can provide the look you want without having to make a separate part.",
    "Нужный внешний вид можно получить на оригинале без изготовления отдельной детали.",
  ],
  budget: [
    "Parçada kalıp ve yeni montaj ayakları gerektirecek bir hedef görünmediği için ek işçiliği azaltmak daha uygun.",
    "The brief does not call for a new mould or mounts, so avoiding that additional work is a better fit.",
    "Задача не требует новой формы и креплений, поэтому разумно избежать этой дополнительной работы.",
  ],
};

function checksFor(decision: Decision): CheckId[] {
  const { active, recommendation } = decision;
  const relevant =
    recommendation === "preserveOriginal"
      ? active.filter(
          (rule) =>
            rule.preserve ||
            rule.excludes ||
            (rule.conditional && rule.category === "verification"),
        )
      : active.filter(
          (rule) =>
            rule.favors !==
              (recommendation === "lamination" ? "infusion" : "lamination") ||
            rule.category === "physical",
        );
  const checks = relevant
    .flatMap((rule) => rule.checks ?? [])
    .map((check) => {
      if (recommendation === "infusion" && check === "flex")
        return "flexFunction";
      if (recommendation === "infusion" && check === "surface")
        return "originalMaterial";
      return check;
    });
  if (recommendation === "infusion") {
    checks.push("mould", "mounts");
  } else if (recommendation === "lamination" && !checks.includes("surface")) {
    checks.push("surface");
  }
  if (recommendation === "preserveOriginal" && !decision.primary)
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

  if (recommendation === "preserveOriginal" && !decision.primary)
    ids.push("conflictingTargets");
  if (
    recommendation === "infusion" &&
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
        purpose: answers.purpose === "weight" ? "appearance" : answers.purpose,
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
  const decision = decide(answers, verified);
  const { recommendation, active, primary } = decision;
  const alternative =
    recommendation === "lamination"
      ? "infusion"
      : recommendation === "infusion"
        ? "lamination"
        : "both";
  const primaryId = primary?.id ?? "incompatibleRequirements";
  const toReason = (rule: ActiveRule) =>
    reason(rule.id, evidenceFor(rule, answers), answers, lang);
  const blockers = active.filter((rule) => rule.preserve || rule.excludes);
  const primaryReason = primary
    ? toReason(primary)
    : reason(
        primaryId,
        blockers.flatMap((rule) => evidenceFor(rule, answers)),
        answers,
        lang,
      );

  const supportingRules = active.filter((rule) => {
    if (rule === primary || rule.category === "tie") return false;
    if (recommendation === "preserveOriginal") return !!rule.preserve;
    return (
      rule.favors === recommendation ||
      (!rule.favors && decisiveCaveats.has(rule.id))
    );
  });
  const conflictingRules =
    recommendation === "preserveOriginal"
      ? active.filter(
          (rule) =>
            !!rule.favors &&
            (blockers.includes(rule) || alternativeFactors.has(rule.id)),
        )
      : active.filter(
          (rule) =>
            rule.favors === alternative && alternativeFactors.has(rule.id),
        );

  const conditional =
    active.some(
      (rule) =>
        rule.conditional && (!rule.favors || rule.favors === recommendation),
    ) ||
    (recommendation === "infusion" &&
      (answers.mounts === "exact" || answers.safety !== "appearance"));
  const recommendationStatus =
    recommendation === "preserveOriginal"
      ? "preserveOriginal"
      : conditional
        ? "conditional"
        : "preliminary";
  const conclusionKey =
    recommendation === "lamination" && conditional
      ? "laminationConditional"
      : recommendation === "infusion" && conditional
        ? "infusionConditional"
        : recommendation;

  const requiredChecks = checksFor(decision);
  const nextStepId =
    primary?.checks?.[0] ??
    (conditional || recommendation === "preserveOriginal"
      ? requiredChecks[0]
      : undefined);
  const nextStep = nextStepId && nextCheckCopy[nextStepId];
  const finalConclusion = [
    inQuizLanguage(conclusionCopy[conclusionKey], lang),
    nextStep && inQuizLanguage(nextStep, lang),
  ]
    .filter(Boolean)
    .join(" ");

  const tradeoff =
    alternativeReason[primaryId] ??
    (alternative === "infusion"
      ? alternativeCopy.infusionTradeoff
      : alternative === "lamination"
        ? alternativeCopy.laminationTradeoff
        : null);
  const alternativeExplanation = [
    inQuizLanguage(alternativeCopy[alternative], lang),
    tradeoff && inQuizLanguage(tradeoff, lang),
  ]
    .filter(Boolean)
    .join(" ");

  return {
    recommendation,
    recommendationStatus,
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

export function methodAnswerOrder(
  name: MethodQuestionName,
  values: readonly string[],
) {
  const question = methodQuizQuestions.find((item) => item.name === name);
  return Object.keys(question?.options ?? {}).filter((value) =>
    values.includes(value),
  );
}

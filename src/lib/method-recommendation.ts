type YesNoAnswer = "yes" | "no" | "unsure";

export type MethodAnswers = {
  load?: YesNoAnswer;
  heat?: YesNoAnswer;
  purpose?: "appearance" | "sport" | "other";
  target?: "existing" | "new" | "unsure";
  flex?: YesNoAnswer;
  reference?: YesNoAnswer;
};

export type MethodReason =
  | "load"
  | "heat"
  | "flex"
  | "sport"
  | "goal"
  | "existing"
  | "new"
  | "reference";

export function getMethodRecommendation({
  load,
  heat,
  purpose,
  target,
  flex,
  reference,
}: MethodAnswers): {
  method: "lamination" | "infusion" | "review";
  reasons: MethodReason[];
} | null {
  if (!load || !heat || !purpose || !target) return null;
  if (target === "existing" && !flex) return null;
  if (target === "new" && !reference) return null;

  const reasons: MethodReason[] = [];
  if (load !== "no") reasons.push("load");
  if (heat !== "no") reasons.push("heat");
  if (target === "existing" && flex !== "no") reasons.push("flex");
  if (target === "existing" && purpose === "sport") reasons.push("sport");
  if (target === "unsure") reasons.push("goal");
  if (reasons.length > 0) return { method: "review", reasons };

  if (target === "existing")
    return { method: "lamination", reasons: ["existing"] };
  return {
    method: "infusion",
    reasons: reference === "yes" ? ["new"] : ["new", "reference"],
  };
}

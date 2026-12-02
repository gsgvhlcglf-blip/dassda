import type { MethodAnswers } from "./method-recommendation";

const yesNoOptions = [
  ["yes", "methodQuizYes"],
  ["no", "methodQuizNo"],
  ["unsure", "methodQuizUnsure"],
] as const;

const commonQuestions = [
  { name: "load", title: "methodQuizLoad", options: yesNoOptions },
  { name: "heat", title: "methodQuizHeat", options: yesNoOptions },
  {
    name: "purpose",
    title: "methodQuizPurpose",
    options: [
      ["appearance", "methodQuizAppearance"],
      ["sport", "methodQuizSport"],
      ["other", "methodQuizOther"],
    ],
  },
  {
    name: "target",
    title: "methodQuizTarget",
    options: [
      ["existing", "methodQuizExisting"],
      ["new", "methodQuizNew"],
      ["unsure", "methodQuizUnsure"],
    ],
  },
] as const;

const conditionalQuestions = {
  existing: { name: "flex", title: "methodQuizFlex", options: yesNoOptions },
  new: {
    name: "reference",
    title: "methodQuizReference",
    options: yesNoOptions,
  },
} as const;

export function methodQuizQuestions(target: MethodAnswers["target"]) {
  return target === "existing" || target === "new"
    ? [...commonQuestions, conditionalQuestions[target]]
    : commonQuestions;
}

export function methodQuizResponses(answers: MethodAnswers) {
  return methodQuizQuestions(answers.target).flatMap(
    ({ name, title, options }) => {
      const choice = options.find(([value]) => value === answers[name]);
      return choice ? [{ name, title, answer: choice[1] }] : [];
    },
  );
}

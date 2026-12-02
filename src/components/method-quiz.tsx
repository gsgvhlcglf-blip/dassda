"use client";

import { useEffect, useRef, useState } from "react";
import {
  getMethodRecommendation,
  type MethodAnswers,
  type MethodReason,
} from "@/lib/method-recommendation";
import type { MessageKey } from "@/lib/i18n";
import { VisualText } from "./visual-text";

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

const questionHints: Partial<Record<keyof MethodAnswers, MessageKey>> = {
  load: "methodQuizLoadHint",
  heat: "methodQuizHeatHint",
};

const conditionalQuestions = {
  existing: { name: "flex", title: "methodQuizFlex", options: yesNoOptions },
  new: {
    name: "reference",
    title: "methodQuizReference",
    options: yesNoOptions,
  },
} as const;

const resultLabels = {
  lamination: "methodQuizResultLamination",
  infusion: "methodQuizResultInfusion",
  review: "methodQuizResultReview",
} as const;

const reasonLabels: Record<MethodReason, MessageKey> = {
  load: "methodQuizReasonLoad",
  heat: "methodQuizReasonHeat",
  flex: "methodQuizReasonFlex",
  sport: "methodQuizReasonSport",
  goal: "methodQuizReasonGoal",
  existing: "methodQuizReasonExisting",
  new: "methodQuizReasonNew",
  reference: "methodQuizReasonReference",
};

export function MethodQuiz() {
  const [answers, setAnswers] = useState<MethodAnswers>({});
  const [submitted, setSubmitted] = useState(false);
  const resultElement = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (submitted) resultElement.current?.scrollIntoView({ block: "nearest" });
  }, [submitted]);

  const extraQuestion =
    answers.target === "existing" || answers.target === "new"
      ? conditionalQuestions[answers.target]
      : null;
  const questions = extraQuestion
    ? [...commonQuestions, extraQuestion]
    : commonQuestions;
  const result = submitted ? getMethodRecommendation(answers) : null;

  return (
    <section
      className="home-method-quiz"
      aria-labelledby="home-method-quiz-title"
    >
      <h2 id="home-method-quiz-title">
        <VisualText textKey="ui:methodQuizTitle" />
      </h2>
      <form
        className="method-quiz-form"
        data-no-analytics
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="method-quiz-questions">
          {questions.map(({ name, title, options }) => {
            const hint = questionHints[name];
            const hintId = hint ? `method-quiz-${name}-hint` : undefined;
            return (
              <fieldset
                className="method-quiz-question"
                key={name}
                aria-describedby={hintId}
              >
                <legend>
                  <VisualText textKey={`ui:${title}`} />
                </legend>
                {hint && (
                  <p id={hintId} className="method-quiz-hint">
                    <VisualText textKey={`ui:${hint}`} />
                  </p>
                )}
                <div className="method-quiz-options">
                  {options.map(([value, label]) => (
                    <label className="method-quiz-option" key={value}>
                      <input
                        type="radio"
                        required
                        name={name}
                        value={value}
                        checked={answers[name] === value}
                        onChange={() => {
                          setAnswers((previous) => ({
                            ...previous,
                            [name]: value,
                          }));
                          setSubmitted(false);
                        }}
                      />
                      <VisualText textKey={`ui:${label}`} />
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          })}
        </div>
        <div className="method-quiz-actions">
          <button className="button" type="submit">
            <VisualText textKey="ui:methodQuizSubmit" />
          </button>
        </div>
      </form>
      <div role="status" aria-atomic="true">
        {result && (
          <div className="method-quiz-result" ref={resultElement}>
            <p className="method-quiz-result-label">
              <VisualText textKey="ui:methodQuizRecommendation" />
            </p>
            <h3>
              <VisualText textKey={`ui:${resultLabels[result.method]}`} />
            </h3>
            <ul>
              {result.reasons.map((reason) => (
                <li key={reason}>
                  <VisualText textKey={`ui:${reasonLabels[reason]}`} />
                </li>
              ))}
            </ul>
            <p className="method-quiz-next-step">
              <VisualText textKey="ui:methodQuizShareDetails" />
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

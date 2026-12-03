"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import {
  getMethodQuizQuestions,
  normalizeMethodDraft,
  optionDetailText,
  optionText,
  questionHintText,
  questionText,
  toggleMultipleAnswer,
  type EnvironmentAnswer,
  type PurposeAnswer,
  type MethodDraft,
} from "@/lib/method-quiz-content";
import {
  evaluateMethodDraft,
  type MethodReason,
  type MethodResult,
} from "@/lib/method-recommendation";
import type { Lang } from "@/lib/types";
import { VisualText } from "./visual-text";

const titles = {
  lamination: "methodQuizResultLamination",
  vacuum_infusion: "methodQuizResultInfusion",
} as const;

const alternatives = {
  lamination: "methodQuizAlternativeLamination",
  vacuum_infusion: "methodQuizAlternativeInfusion",
} as const;

// Keep technical diagnostics in the recommendation model. Show only factors
// that explain the choice or materially affect safe and suitable production.
const relevantReasons = new Set<MethodReason["id"]>([
  "retainOriginal",
  "lessWeight",
  "newPart",
  "useOriginal",
  "noClearance",
  "thermalInfusion",
  "thermalLamination",
  "surfaceIncompatible",
  "functionalFlex",
  "flexAndImpact",
  "flexAndVibration",
  "markedFlex",
  "mountsOriginal",
  "coatingSelected",
  "visualGoal",
  "preserveFeatures",
  "knownSurface",
  "impactCheck",
  "criticalSafety",
  "unknownSafety",
  "impactAndLoad",
  "unsuitableHeat",
  "unsuitableChemical",
  "highLoad",
  "independentLoad",
  "uncertainRole",
  "performanceDesign",
  "heatCheck",
  "tightClearance",
  "surfaceCheck",
]);

function QuizReason({ reason }: { reason: MethodReason }) {
  return (
    <div className="method-quiz-reason" data-reason={reason.id}>
      <p className="method-quiz-reason-title">{reason.title}</p>
      <p>{reason.detail}</p>
    </div>
  );
}

function MethodQuizResult({
  result,
  heading,
}: {
  result: MethodResult;
  heading: Ref<HTMLHeadingElement>;
}) {
  const candidates = [result.primaryReason, ...result.supportingReasons];
  const available = new Set(candidates.map(({ id }) => id));
  const reasons = candidates.filter(
    ({ id, evidence }, index) =>
      index === 0 ||
      (relevantReasons.has(id) &&
        (id !== "impactCheck" ||
          evidence.some(
            (fact) =>
              fact.question === "impact" && fact.answers.includes("strong"),
          )) &&
        !(
          id === "heatCheck" &&
          (available.has("thermalLamination") ||
            available.has("thermalInfusion") ||
            available.has("unsuitableHeat"))
        ) &&
        !(id === "visualGoal" && available.has("coatingSelected")) &&
        !(
          id === "independentLoad" &&
          (available.has("highLoad") || available.has("criticalSafety"))
        )),
  );
  const conflict = result.conflictingFactors.find(
    ({ id }) => id === "thermalLamination" || id === "useOriginal",
  );
  const incompatibleCopy =
    conflict?.id === "thermalLamination"
      ? "methodQuizIncompatibleThermal"
      : conflict?.id === "useOriginal"
        ? "methodQuizIncompatibleOriginal"
        : "methodQuizStatusUnsuitable";
  const showIncompatibleConditions =
    result.productionStatus === "unsuitable_under_current_conditions" &&
    !available.has("unsuitableHeat") &&
    !available.has("unsuitableChemical");
  return (
    <div
      className="method-quiz-result"
      data-recommendation={result.recommendedMethod}
      data-production-status={result.productionStatus}
    >
      <header className="method-quiz-result-head">
        <p className="eyebrow">
          <VisualText textKey="ui:methodQuizRecommendation" />
        </p>
        <h3 ref={heading} tabIndex={-1} data-quiz-heading>
          <VisualText textKey={`ui:${titles[result.recommendedMethod]}`} />
        </h3>
        <p>{result.introduction}</p>
      </header>

      <div className="method-quiz-assessment">
        <section aria-labelledby="method-quiz-reasons-title">
          <h4 id="method-quiz-reasons-title">
            <VisualText textKey="ui:methodQuizReasonHeading" />
          </h4>
          <ol className="method-quiz-reasons">
            {reasons.map((reason, index) => (
              <li key={reason.id}>
                <QuizReason reason={reason} />
                {index === 0 && showIncompatibleConditions && (
                  <p className="method-quiz-incompatible">
                    <VisualText textKey={`ui:${incompatibleCopy}`} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section
          className="method-quiz-context"
          aria-labelledby="method-quiz-alternative-title"
        >
          <h4 id="method-quiz-alternative-title">
            <VisualText textKey={`ui:${alternatives[result.alternative]}`} />
          </h4>
          <p>{result.alternativeExplanation}</p>
        </section>
      </div>

      <p className="method-quiz-note">
        <VisualText textKey="ui:methodQuizNote" />
      </p>
    </div>
  );
}

const transitionMs = 180;

export function MethodQuiz({ lang }: { lang: Lang }) {
  const [answers, setAnswers] = useState<MethodDraft>({});
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blockedUntil = useRef(0);
  const started = useRef(false);
  const questions = getMethodQuizQuestions(answers);
  const total = questions.length;
  const question = questions[step];
  const result = step === total ? evaluateMethodDraft(answers, lang) : null;
  const selected = question ? answers[question.name] : undefined;
  const multiple = question && "multiple" in question;

  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  useEffect(() => {
    const current = heading.current;
    if (!started.current || !current) return;
    current.focus({ preventScroll: true });
    const bounds = current.getBoundingClientRect();
    const topInset = Math.max(
      0,
      document.querySelector(".site-header")?.getBoundingClientRect().bottom ??
        0,
    );
    if (
      step === total ||
      bounds.top < topInset ||
      bounds.top >= window.innerHeight
    ) {
      current.scrollIntoView({ block: "start" });
    }
  }, [step, total]);

  function navigate(index: number) {
    started.current = true;
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    blockedUntil.current = 0;
    setStep(index);
  }

  function select(value: string) {
    if (
      !question ||
      timer.current !== null ||
      Date.now() < blockedUntil.current
    )
      return;
    if (question.name === "purpose") {
      const goal = value as PurposeAnswer;
      setAnswers((previous) => ({
        ...previous,
        purpose: toggleMultipleAnswer(previous.purpose ?? [], goal),
      }));
    } else if (question.name === "environment") {
      const condition = value as EnvironmentAnswer;
      setAnswers((previous) => ({
        ...previous,
        environment: toggleMultipleAnswer(
          previous.environment ?? [],
          condition,
        ),
      }));
    } else {
      setAnswers((previous) =>
        normalizeMethodDraft({ ...previous, [question.name]: value }),
      );
      blockedUntil.current = Date.now() + transitionMs + 160;
      timer.current = setTimeout(() => {
        timer.current = null;
        setStep(step + 1);
      }, transitionMs);
    }
  }

  return (
    <section
      className="home-method-quiz"
      aria-labelledby="home-method-quiz-title"
      data-no-analytics
    >
      <div className="method-quiz-intro">
        <h2 id="home-method-quiz-title">
          <VisualText textKey="ui:methodQuizTitle" />
        </h2>
        <p>
          <VisualText textKey="ui:methodQuizIntro" />
        </p>
      </div>
      {result ? (
        <MethodQuizResult result={result} heading={heading} />
      ) : (
        question && (
          <form
            className="method-quiz-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (
                multiple &&
                selected?.length &&
                Date.now() >= blockedUntil.current
              )
                navigate(step + 1);
            }}
          >
            <progress
              className="method-quiz-progress"
              value={step + 1}
              max={total}
              aria-labelledby="method-quiz-position"
            />
            <div className="method-quiz-step" key={question.name}>
              <div>
                <p
                  id="method-quiz-position"
                  className="eyebrow method-quiz-position"
                >
                  <span className="sr-only">
                    <VisualText textKey="ui:methodQuizStep" />{" "}
                  </span>
                  {String(step + 1).padStart(2, "0")} / {total}
                </p>
                <h3
                  id="method-quiz-question"
                  ref={heading}
                  tabIndex={-1}
                  data-quiz-heading
                  aria-describedby="method-quiz-position method-quiz-hint"
                >
                  <VisualText textKey={`ui:${questionText(question.name)}`} />
                </h3>
                <p id="method-quiz-hint">
                  <VisualText
                    textKey={`ui:${questionHintText(question.name)}`}
                  />
                </p>
                {question.name === "purpose" && (
                  <p className="method-quiz-multiple">
                    <VisualText textKey="ui:methodQuizMultiple" />
                  </p>
                )}
              </div>
              <fieldset
                className={
                  multiple
                    ? "method-quiz-options method-quiz-options-multiple"
                    : "method-quiz-options"
                }
                aria-labelledby="method-quiz-question"
                aria-describedby="method-quiz-hint"
                onClickCapture={(event) => {
                  if (
                    timer.current !== null ||
                    Date.now() < blockedUntil.current ||
                    (!multiple && event.detail > 1)
                  )
                    event.preventDefault();
                }}
              >
                {Object.keys(question.options).map((value, index) => {
                  const labelId = `method-choice-${question.name}-${value}`;
                  const checked =
                    typeof selected === "string"
                      ? selected === value
                      : ((selected as readonly string[] | undefined)?.includes(
                          value,
                        ) ?? false);
                  return (
                    <label className="method-quiz-option" key={value}>
                      <input
                        type={multiple ? "checkbox" : "radio"}
                        name={question.name}
                        value={value}
                        checked={checked}
                        aria-labelledby={labelId}
                        aria-describedby={labelId + "-detail"}
                        onClick={multiple ? undefined : () => select(value)}
                        onChange={() => select(value)}
                      />
                      <span
                        className="method-quiz-option-index"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span id={labelId} className="method-quiz-option-title">
                        <VisualText
                          textKey={`ui:${optionText(question.name, value)}`}
                        />
                      </span>
                      <span
                        id={labelId + "-detail"}
                        className="method-quiz-option-detail"
                      >
                        <VisualText
                          textKey={`ui:${optionDetailText(question.name, value)}`}
                        />
                      </span>
                      <span
                        className="method-quiz-option-mark"
                        aria-hidden="true"
                      />
                    </label>
                  );
                })}
              </fieldset>
            </div>
            {(step > 0 || multiple) && (
              <div className="method-quiz-actions">
                {step > 0 && (
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => navigate(step - 1)}
                  >
                    <VisualText textKey="ui:methodQuizBack" />
                  </button>
                )}
                {multiple && (
                  <button
                    className="button"
                    type="submit"
                    disabled={!selected?.length}
                  >
                    <VisualText
                      textKey={
                        step + 1 === total
                          ? "ui:methodQuizSubmit"
                          : "ui:methodQuizNext"
                      }
                    />
                  </button>
                )}
              </div>
            )}
          </form>
        )
      )}
    </section>
  );
}

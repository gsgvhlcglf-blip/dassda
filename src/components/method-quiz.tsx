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

const statuses = {
  verification_required: "methodQuizStatusVerification",
  engineering_validation_required: "methodQuizStatusEngineering",
  unsuitable_under_current_conditions: "methodQuizStatusUnsuitable",
} as const;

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
  onEdit,
  onRestart,
}: {
  result: MethodResult;
  heading: Ref<HTMLHeadingElement>;
  onEdit: () => void;
  onRestart: () => void;
}) {
  const reasons = [result.primaryReason, ...result.supportingReasons];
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
        {result.productionStatus !== "preliminary" && (
          <p className="method-quiz-production-status">
            <VisualText textKey={`ui:${statuses[result.productionStatus]}`} />
          </p>
        )}
      </header>

      <div className="method-quiz-assessment">
        <section aria-labelledby="method-quiz-reasons-title">
          <h4 id="method-quiz-reasons-title">
            <VisualText textKey="ui:methodQuizReasonHeading" />
          </h4>
          <ol className="method-quiz-reasons">
            {reasons.map((reason) => (
              <li key={reason.id}>
                <QuizReason reason={reason} />
              </li>
            ))}
          </ol>
        </section>

        <div className="method-quiz-context">
          <section aria-labelledby="method-quiz-alternative-title">
            <h4 id="method-quiz-alternative-title">
              <VisualText textKey={`ui:${alternatives[result.alternative]}`} />
            </h4>
            <p>{result.alternativeExplanation}</p>
            {result.conflictingFactors.map((reason) => (
              <QuizReason key={reason.id} reason={reason} />
            ))}
          </section>

          {result.requiredChecks.length > 0 && (
            <section aria-labelledby="method-quiz-checks-title">
              <h4 id="method-quiz-checks-title">
                <VisualText textKey="ui:methodQuizChecksTitle" />
              </h4>
              <ul>
                {result.requiredChecks.map(({ id, text }) => (
                  <li key={id}>{text}</li>
                ))}
              </ul>
            </section>
          )}

          {result.changeConditions.length > 0 && (
            <section aria-labelledby="method-quiz-change-title">
              <h4 id="method-quiz-change-title">
                <VisualText textKey="ui:methodQuizConditionsTitle" />
              </h4>
              <ul>
                {result.changeConditions.map(({ id, text }) => (
                  <li key={id}>{text}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      <section
        className="method-quiz-conclusion"
        aria-labelledby="method-quiz-conclusion"
      >
        <h4 id="method-quiz-conclusion">
          <VisualText textKey="ui:methodQuizConclusion" />
        </h4>
        <p>{result.finalConclusion}</p>
      </section>
      <div className="method-quiz-actions">
        <button type="button" className="button" onClick={onEdit}>
          <VisualText textKey="ui:methodQuizEdit" />
        </button>
        <button type="button" className="text-link" onClick={onRestart}>
          <VisualText textKey="ui:methodQuizRestart" />
        </button>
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
  const [step, setStep] = useState(-1);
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
      step < 0 ||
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
        <h2
          id="home-method-quiz-title"
          ref={step < 0 ? heading : undefined}
          tabIndex={step < 0 ? -1 : undefined}
        >
          <VisualText textKey="ui:methodQuizTitle" />
        </h2>
        <p>
          <VisualText textKey="ui:methodQuizIntro" />
        </p>
        {step < 0 && (
          <button className="button" type="button" onClick={() => navigate(0)}>
            <VisualText textKey="ui:methodQuizStart" />
          </button>
        )}
      </div>
      {result ? (
        <MethodQuizResult
          result={result}
          heading={heading}
          onEdit={() => navigate(0)}
          onRestart={() => {
            setAnswers({});
            navigate(-1);
          }}
        />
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

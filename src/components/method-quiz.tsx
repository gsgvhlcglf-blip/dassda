"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import {
  answerText,
  methodQuizQuestions,
  questionHintText,
  questionText,
  toggleEnvironment,
  type EnvironmentAnswer,
  type MethodDraft,
} from "@/lib/method-quiz-content";
import {
  evaluateMethodDraft,
  methodAnswerOrder,
  type MethodReason,
  type MethodResult,
} from "@/lib/method-recommendation";
import type { Lang } from "@/lib/types";
import { VisualText } from "./visual-text";

const titles = {
  lamination: "methodQuizResultLamination",
  infusion: "methodQuizResultInfusion",
  preserveOriginal: "methodQuizResultPreserve",
} as const;

const alternatives = {
  lamination: "methodQuizAlternativeLamination",
  infusion: "methodQuizAlternativeInfusion",
  both: "methodQuizAlternativeBoth",
} as const;

function QuizReason({ reason }: { reason: MethodReason }) {
  const answerKeys = reason.evidence.flatMap(({ question, answers }) =>
    methodAnswerOrder(question, answers).map((answer) =>
      answerText(question, answer),
    ),
  );
  return (
    <div className="method-quiz-reason" data-reason={reason.id}>
      <p className="method-quiz-reason-title">{reason.title}</p>
      {answerKeys.length > 0 && (
        <ul className="method-quiz-evidence" role="list">
          {answerKeys.map((key) => (
            <li key={key}>
              <VisualText textKey={`ui:${key}`} />
            </li>
          ))}
        </ul>
      )}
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
      data-recommendation={result.recommendation}
    >
      <header className="method-quiz-result-head">
        <p className="eyebrow">
          <VisualText
            textKey={
              result.recommendationStatus === "conditional"
                ? "ui:methodQuizConditional"
                : "ui:methodQuizRecommendation"
            }
          />
        </p>
        <h3 ref={heading} tabIndex={-1} data-quiz-heading>
          <VisualText textKey={`ui:${titles[result.recommendation]}`} />
        </h3>
        <p>{result.introduction}</p>
      </header>

      <div className="method-quiz-assessment">
        <section aria-labelledby="method-quiz-reasons-title">
          <h4 id="method-quiz-reasons-title">
            <VisualText
              textKey={
                result.recommendation === "preserveOriginal"
                  ? "ui:methodQuizPreserveReasonHeading"
                  : "ui:methodQuizReasonHeading"
              }
            />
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
        </div>
      </div>

      <section
        className="method-quiz-conclusion"
        aria-labelledby="method-quiz-conclusion-title"
      >
        <h4 id="method-quiz-conclusion-title">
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

const total = methodQuizQuestions.length;

export function MethodQuiz({ lang }: { lang: Lang }) {
  const [answers, setAnswers] = useState<MethodDraft>({});
  const [step, setStep] = useState(-1);
  const heading = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);
  const question = methodQuizQuestions[step];
  const result = step === total ? evaluateMethodDraft(answers, lang) : null;
  const selected = question ? answers[question.name] : undefined;
  const answered = typeof selected === "string" || !!selected?.length;
  const position = String(step + 1).padStart(2, "0");

  useEffect(() => {
    const currentHeading = heading.current;
    if (!interacted.current || !currentHeading) return;

    currentHeading.focus({ preventScroll: true });
    const bounds = currentHeading.getBoundingClientRect();
    const topInset = Math.max(
      0,
      document.querySelector(".site-header")?.getBoundingClientRect().bottom ??
        0,
    );
    if (
      step < 0 ||
      step === total ||
      bounds.bottom <= topInset ||
      bounds.top >= window.innerHeight
    ) {
      currentHeading.scrollIntoView({ block: "nearest" });
    }
  }, [step]);

  return (
    <section
      className="home-method-quiz"
      aria-labelledby="home-method-quiz-title"
      data-no-analytics
    >
      {step < 0 ? (
        <div className="method-quiz-intro">
          <h2
            id="home-method-quiz-title"
            ref={heading}
            tabIndex={-1}
            data-quiz-heading
          >
            <VisualText textKey="ui:methodQuizTitle" />
          </h2>
          <p>
            <VisualText textKey="ui:methodQuizIntro" />
          </p>
          <button
            className="button"
            type="button"
            onClick={() => {
              interacted.current = true;
              setStep(0);
            }}
          >
            <VisualText textKey="ui:methodQuizStart" />
          </button>
        </div>
      ) : (
        <>
          <h2 className="sr-only" id="home-method-quiz-title">
            <VisualText textKey="ui:methodQuizTitle" />
          </h2>
          {result ? (
            <MethodQuizResult
              result={result}
              heading={heading}
              onEdit={() => setStep(0)}
              onRestart={() => {
                setAnswers({});
                setStep(-1);
              }}
            />
          ) : (
            question && (
              <form
                className="method-quiz-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (answered) setStep(step + 1);
                }}
              >
                <div className="method-quiz-progress">
                  <span id="method-quiz-position" className="eyebrow">
                    <span className="sr-only">
                      <VisualText textKey="ui:methodQuizStep" />{" "}
                    </span>
                    {position} / {total}
                  </span>
                  <progress
                    value={step + 1}
                    max={total}
                    aria-labelledby="method-quiz-position"
                  />
                </div>

                <div className="method-quiz-step" key={question.name}>
                  <div>
                    <h3
                      id="method-quiz-question"
                      ref={heading}
                      tabIndex={-1}
                      data-quiz-heading
                      aria-describedby="method-quiz-position"
                    >
                      <VisualText
                        textKey={`ui:${questionText(question.name)}`}
                      />
                    </h3>
                    {"hint" in question && (
                      <p id="method-quiz-hint">
                        <VisualText
                          textKey={`ui:${questionHintText(question.name)}`}
                        />
                      </p>
                    )}
                  </div>
                  <fieldset
                    className="method-quiz-options"
                    aria-labelledby="method-quiz-question"
                    aria-describedby={
                      "hint" in question ? "method-quiz-hint" : undefined
                    }
                  >
                    {Object.keys(question.options).map((value) => (
                      <label className="method-quiz-option" key={value}>
                        <input
                          type={
                            question.name === "environment"
                              ? "checkbox"
                              : "radio"
                          }
                          name={question.name}
                          value={value}
                          required={question.name !== "environment"}
                          checked={
                            typeof selected === "string"
                              ? selected === value
                              : (selected?.includes(
                                  value as EnvironmentAnswer,
                                ) ?? false)
                          }
                          onChange={() =>
                            setAnswers((previous) =>
                              question.name === "environment"
                                ? {
                                    ...previous,
                                    environment: toggleEnvironment(
                                      previous.environment ?? [],
                                      value as EnvironmentAnswer,
                                    ),
                                  }
                                : { ...previous, [question.name]: value },
                            )
                          }
                        />
                        <VisualText
                          textKey={`ui:${answerText(question.name, value)}`}
                        />
                      </label>
                    ))}
                  </fieldset>
                </div>

                <div className="method-quiz-actions">
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => setStep(step - 1)}
                  >
                    <VisualText textKey="ui:methodQuizBack" />
                  </button>
                  <button className="button" type="submit" disabled={!answered}>
                    <VisualText
                      textKey={
                        step === total - 1
                          ? "ui:methodQuizSubmit"
                          : "ui:methodQuizNext"
                      }
                    />
                  </button>
                </div>
              </form>
            )
          )}
        </>
      )}
    </section>
  );
}

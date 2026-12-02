"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  getMethodRecommendation,
  type MethodAnswers,
  type MethodReason,
} from "@/lib/method-recommendation";
import {
  methodQuizQuestions,
  methodQuizResponses,
} from "@/lib/method-quiz-content";
import { methodQuizToken } from "@/lib/method-quiz-transfer";
import { requestLink } from "@/lib/requests";
import type { MessageKey } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { useVisualImage } from "@/lib/visual";
import { VisualText } from "./visual-text";

type ProductionImage = {
  method: "lamination" | "infusion";
  label: MessageKey;
  image: string;
  visualId: string;
};
const questionHints: Partial<Record<keyof MethodAnswers, MessageKey>> = {
  load: "methodQuizLoadHint",
  heat: "methodQuizHeatHint",
};
const resultContent = {
  lamination: {
    title: "methodQuizResultLamination",
    image: "/images/home-editorial-weave.webp",
    alternative: "methodQuizAlternativeInfusion",
  },
  infusion: {
    title: "methodQuizResultInfusion",
    image: "/images/home-editorial-bike.webp",
    alternative: "methodQuizAlternativeLamination",
  },
  review: {
    title: "methodQuizResultReview",
    image: "/images/home-editorial-detail.webp",
    alternative: "methodQuizAlternativeReview",
  },
} as const;

const reasonQuestions: Record<MethodReason, keyof MethodAnswers> = {
  load: "load",
  heat: "heat",
  flex: "flex",
  sport: "purpose",
  goal: "target",
  existing: "target",
  new: "target",
  reference: "reference",
};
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

function ProductionPreview({ method }: { method: ProductionImage }) {
  const image = useVisualImage(method.visualId, method.image) || method.image;
  return (
    <figure>
      <div className="method-quiz-image">
        <Image
          src={image}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 767px) 45vw, 26vw"
        />
      </div>
      <figcaption>
        <VisualText textKey={`ui:${method.label}`} />
      </figcaption>
    </figure>
  );
}

export function MethodQuiz({
  methods,
  lang,
}: {
  methods: readonly ProductionImage[];
  lang: Lang;
}) {
  const [answers, setAnswers] = useState<MethodAnswers>({});
  const [step, setStep] = useState(-1);
  const [showResult, setShowResult] = useState(false);
  const hasStarted = useRef(false);
  const stageHeading = useRef<HTMLHeadingElement>(null);
  const questions = methodQuizQuestions(answers.target);
  const question = questions[step];
  const total = answers.target === "unsure" ? questions.length : 5;
  const result = showResult ? getMethodRecommendation(answers) : null;
  const responses = result ? methodQuizResponses(answers) : [];

  useEffect(() => {
    const heading = stageHeading.current;
    if (!heading || !hasStarted.current) return;
    heading.focus({ preventScroll: true });
    if (step < 0 || showResult) heading.scrollIntoView({ block: "nearest" });
  }, [step, showResult]);

  return (
    <section
      className="home-method-quiz"
      aria-labelledby="home-method-quiz-title"
    >
      {step < 0 ? (
        <div className="method-quiz-intro">
          <div>
            <h2 id="home-method-quiz-title" ref={stageHeading} tabIndex={-1}>
              <VisualText textKey="ui:methodQuizTitle" />
            </h2>
            <p>
              <VisualText textKey="ui:methodQuizIntro" />
            </p>
            <button
              className="button"
              type="button"
              onClick={() => {
                hasStarted.current = true;
                setStep(0);
              }}
            >
              <VisualText textKey="ui:methodQuizStart" />
            </button>
          </div>
          <div className="method-quiz-images">
            {methods.map((method) => (
              <ProductionPreview key={method.method} method={method} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <h2 className="sr-only" id="home-method-quiz-title">
            <VisualText textKey="ui:methodQuizTitle" />
          </h2>
          {result ? (
            <div className="method-quiz-result">
              <div className="method-quiz-result-head">
                <div>
                  <p className="eyebrow">
                    <VisualText textKey="ui:methodQuizRecommendation" />
                  </p>
                  <h3 ref={stageHeading} tabIndex={-1}>
                    <VisualText
                      textKey={`ui:${resultContent[result.method].title}`}
                    />
                  </h3>
                </div>
                <div className="method-quiz-image">
                  <Image
                    src={resultContent[result.method].image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 88vw, 54vw"
                  />
                </div>
              </div>
              <div className="method-quiz-assessment">
                <div>
                  <h4>
                    <VisualText textKey="ui:methodQuizReasonHeading" />
                  </h4>
                  <ol className="method-quiz-reasons">
                    {result.reasons.map((reason) => {
                      const response = responses.find(
                        ({ name }) => name === reasonQuestions[reason],
                      );
                      return (
                        <li key={reason}>
                          {response && (
                            <strong>
                              <VisualText textKey={`ui:${response.title}`} />{" "}
                              <VisualText textKey={`ui:${response.answer}`} />
                            </strong>
                          )}
                          <p>
                            <VisualText
                              textKey={`ui:${reasonLabels[reason]}`}
                            />
                          </p>
                        </li>
                      );
                    })}
                    {result.method !== "review" && (
                      <li>
                        <strong>
                          <VisualText textKey="ui:methodQuizConditionsTitle" />
                        </strong>
                        <p>
                          <VisualText textKey="ui:methodQuizConditions" />
                        </p>
                      </li>
                    )}
                  </ol>
                </div>
                <aside className="method-quiz-alternative">
                  <h4>
                    <VisualText textKey="ui:methodQuizAlternativeTitle" />
                  </h4>
                  <p>
                    <VisualText
                      textKey={`ui:${resultContent[result.method].alternative}`}
                    />
                  </p>
                </aside>
              </div>
              <div className="method-quiz-actions">
                <Link
                  className="button"
                  href={requestLink("custom", {
                    lang: lang === "tr" ? undefined : lang,
                    methodQuiz: methodQuizToken(answers),
                  })}
                >
                  <VisualText textKey="ui:methodQuizQuote" />
                </Link>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setAnswers({});
                    setShowResult(false);
                    setStep(-1);
                  }}
                >
                  <VisualText textKey="ui:methodQuizRestart" />
                </button>
              </div>
            </div>
          ) : (
            question && (
              <form
                className="method-quiz-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!answers[question.name]) return;
                  if (questions[step + 1]) setStep(step + 1);
                  else if (getMethodRecommendation(answers))
                    setShowResult(true);
                }}
              >
                <div className="method-quiz-progress">
                  <span className="eyebrow">
                    <VisualText textKey="ui:methodQuizStep" /> {step + 1} /{" "}
                    {total}
                  </span>
                  <progress
                    value={step + 1}
                    max={total}
                    aria-labelledby="home-method-quiz-title"
                  />
                </div>
                <div className="method-quiz-step" key={question.name}>
                  <div>
                    <h3
                      id="method-quiz-question"
                      ref={stageHeading}
                      tabIndex={-1}
                    >
                      <VisualText textKey={`ui:${question.title}`} />
                    </h3>
                    {questionHints[question.name] && (
                      <p id="method-quiz-hint">
                        <VisualText
                          textKey={`ui:${questionHints[question.name]}`}
                        />
                      </p>
                    )}
                  </div>
                  <fieldset
                    className="method-quiz-options"
                    aria-labelledby="method-quiz-question"
                    aria-describedby={
                      questionHints[question.name]
                        ? "method-quiz-hint"
                        : undefined
                    }
                  >
                    {question.options.map(([value, label]) => (
                      <label className="method-quiz-option" key={value}>
                        <input
                          type="radio"
                          name={question.name}
                          value={value}
                          required
                          checked={answers[question.name] === value}
                          onChange={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              ...(question.name === "target" &&
                              previous.target !== value
                                ? { flex: undefined, reference: undefined }
                                : {}),
                              [question.name]: value,
                            }))
                          }
                        />
                        <VisualText textKey={`ui:${label}`} />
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
                  <button
                    className="button"
                    type="submit"
                    disabled={!answers[question.name]}
                  >
                    <VisualText
                      textKey={
                        step + 1 === total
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

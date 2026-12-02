import { z } from "zod";
import {
  getMethodRecommendation,
  type MethodAnswers,
} from "./method-recommendation";

const response = z.enum(["yes", "no", "unsure"]);
const answersSchema = z.strictObject({
  load: response,
  heat: response,
  purpose: z.enum(["appearance", "sport", "other"]),
  target: z.enum(["existing", "new", "unsure"]),
  flex: response.optional(),
  reference: response.optional(),
});

export function methodQuizToken({
  load,
  heat,
  purpose,
  target,
  flex,
  reference,
}: MethodAnswers) {
  return JSON.stringify({
    load,
    heat,
    purpose,
    target,
    flex: target === "existing" ? flex : undefined,
    reference: target === "new" ? reference : undefined,
  });
}

export function readMethodQuiz(token: string | null) {
  if (!token || token.length > 300) return null;
  try {
    const parsed = answersSchema.safeParse(JSON.parse(token));
    if (!parsed.success) return null;
    const result = getMethodRecommendation(parsed.data);
    return result
      ? { answers: parsed.data, result, token: methodQuizToken(parsed.data) }
      : null;
  } catch {
    return null;
  }
}

export function isMethodQuizReviewSource(source: string) {
  if (!source.startsWith("/?methodQuiz=")) return false;
  return (
    readMethodQuiz(new URLSearchParams(source.slice(2)).get("methodQuiz"))
      ?.result.method === "review"
  );
}

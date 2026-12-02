import assert from "node:assert/strict";
import { test } from "node:test";
import { getMethodRecommendation } from "../src/lib/method-recommendation";

const existingPart = {
  load: "no",
  heat: "no",
  purpose: "appearance",
  target: "existing",
  flex: "no",
} as const;

const newPart = {
  load: "no",
  heat: "no",
  purpose: "appearance",
  target: "new",
  reference: "yes",
} as const;

test("recommendations wait for the four common answers and the applicable follow-up", () => {
  assert.equal(getMethodRecommendation({}), null);
  for (const field of ["load", "heat", "purpose", "target", "flex"] as const) {
    assert.equal(
      getMethodRecommendation({ ...existingPart, [field]: undefined }),
      null,
      field,
    );
  }
  assert.equal(
    getMethodRecommendation({ ...newPart, reference: undefined }),
    null,
  );
});

test("suitable existing and new projects recommend their own methods and ignore hidden answers", () => {
  assert.deepEqual(
    getMethodRecommendation({ ...existingPart, reference: "unsure" }),
    { method: "lamination", reasons: ["existing"] },
  );
  assert.deepEqual(getMethodRecommendation({ ...newPart, flex: "yes" }), {
    method: "infusion",
    reasons: ["new"],
  });
  for (const reference of ["no", "unsure"] as const) {
    assert.deepEqual(getMethodRecommendation({ ...newPart, reference }), {
      method: "infusion",
      reasons: ["new", "reference"],
    });
  }
});

test("load, heat and flex concerns each require technical review", () => {
  for (const answer of ["yes", "unsure"] as const) {
    for (const field of ["load", "heat", "flex"] as const) {
      assert.deepEqual(
        getMethodRecommendation({ ...existingPart, [field]: answer }),
        { method: "review", reasons: [field] },
      );
    }
  }
  assert.deepEqual(
    getMethodRecommendation({
      ...newPart,
      load: "yes",
      heat: "unsure",
      reference: "no",
    }),
    { method: "review", reasons: ["load", "heat"] },
  );
});

test("existing sport parts and an uncertain target require technical review", () => {
  assert.deepEqual(
    getMethodRecommendation({ ...existingPart, purpose: "sport" }),
    { method: "review", reasons: ["sport"] },
  );
  assert.deepEqual(
    getMethodRecommendation({ ...newPart, target: "unsure", flex: "yes" }),
    { method: "review", reasons: ["goal"] },
  );
});

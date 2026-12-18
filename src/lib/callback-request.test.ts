import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { callbackRequestSchema } from "./callback-request";

const validRequest = {
  name: "Mario Rossi",
  phone: "+39 333 123 4567",
  email: "mario.rossi@example.com",
  consent: true,
  trap: "",
};

describe("Modulo per essere ricontattati", () => {
  test("accetta nome, cellulare, email e consenso validi", () => {
    assert.deepEqual(callbackRequestSchema.parse(validRequest), validRequest);
  });

  test("rifiuta un numero di cellulare non valido", () => {
    assert.equal(callbackRequestSchema.safeParse({ ...validRequest, phone: "abc" }).success, false);
  });

  test("rifiuta un indirizzo email non valido", () => {
    assert.equal(callbackRequestSchema.safeParse({ ...validRequest, email: "email-non-valida" }).success, false);
  });

  test("richiede il consenso al ricontatto", () => {
    assert.equal(callbackRequestSchema.safeParse({ ...validRequest, consent: false }).success, false);
  });
});

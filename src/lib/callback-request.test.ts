import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { callbackRequestSchema, saveCallbackWithFallback } from "./callback-request";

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

  test("salva direttamente quando Netlify non esegue il servizio", async () => {
    let savedName = "";
    const result = await saveCallbackWithFallback(validRequest, async () => {
      throw new SyntaxError("Unexpected token <");
    }, async (data) => {
      savedName = data.name;
      return null;
    });
    assert.deepEqual(result, { ok: true });
    assert.equal(savedName, validRequest.name);
  });

  test("riutilizza lo stesso identificativo dopo un'interruzione", async () => {
    let rpcId: string | undefined;
    let savedId = "";
    const result = await saveCallbackWithFallback(validRequest, async (data) => {
      rpcId = data.requestId;
      throw new Error("Connection lost");
    }, async (data) => {
      savedId = data.id;
      return { code: "23505" };
    });
    assert.equal(savedId, rpcId);
    assert.deepEqual(result, { ok: true });
  });

  test("non conferma un salvataggio fallito", async () => {
    const result = await saveCallbackWithFallback(validRequest, async () => {
      throw new Error("RPC unavailable");
    }, async () => ({ code: "42501" }));
    assert.equal(result.ok, false);
  });
});

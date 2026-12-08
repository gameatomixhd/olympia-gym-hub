import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { gymHistory, membershipTransferPolicy } from "./membership-benefits";

describe("Storia della palestra", () => {
  test("è aperta dal 1984", () => {
    assert.equal(gymHistory.openingYear, 1984);
  });
  test("nel 2026 conta 42 anni di attività", () => {
    assert.equal(gymHistory.yearsActive, 42);
  });
});

describe("Cessione dell'abbonamento", () => {
  test("l'abbonamento può essere ceduto", () => {
    assert.equal(membershipTransferPolicy.transferable, true);
  });
  test("il destinatario può essere chiunque", () => {
    assert.equal(membershipTransferPolicy.recipient, "anyone");
  });
});
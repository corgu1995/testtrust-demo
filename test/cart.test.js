import { describe, it, expect } from "vitest";
import { cartTotal, applyDiscount } from "../src/cart.js";

describe("cartTotal", () => {
  it("sums price * qty across items", () => {
    expect(cartTotal([{ price: 10, qty: 2 }, { price: 5, qty: 1 }])).toEqual(25);
  });

  it("is 0 for an empty cart", () => {
    expect(cartTotal([])).toEqual(0);
  });
});

describe("applyDiscount", () => {
  it("applies a whole-percentage discount", () => {
    expect(applyDiscount(100, 20)).toBe(80);
  });
});

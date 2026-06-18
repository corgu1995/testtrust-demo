/** Sum of price * quantity across cart items. */
export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/** Apply a whole-number percentage discount, rounded to the nearest integer. */
export function applyDiscount(total, percent) {
  return Math.round(total * (1 - percent / 100));
}

import type { AppliedDiscount } from "@/store/cart-store";

const FREE_SHIPPING_THRESHOLD = 100;
const FLAT_SHIPPING = 12;
const TAX_RATE = 0.0825;

export function computeDiscountAmount(subtotal: number, discount: AppliedDiscount | null) {
  if (!discount) return 0;
  if (discount.type === "percentage") return Math.round(subtotal * (discount.value / 100));
  if (discount.type === "fixed") return Math.min(discount.value, subtotal);
  return 0;
}

export function computeShipping(subtotal: number, discount: AppliedDiscount | null) {
  if (discount?.type === "free_shipping") return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : FLAT_SHIPPING;
}

export function computeOrderTotals(subtotal: number, discount: AppliedDiscount | null) {
  const discountAmount = computeDiscountAmount(subtotal, discount);
  const shipping = computeShipping(subtotal, discount);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = Math.round(taxableAmount * TAX_RATE);
  const total = taxableAmount + shipping + tax;
  return { discountAmount, shipping, tax, total };
}

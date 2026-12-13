import { CartItem, GSTBreakdown } from '../db/schema.ts';

// Base warehouse state (Bengaluru, Karnataka as per factory machinery supplier locations in PDF)
export const SELLER_STATE = 'Karnataka';

/**
 * Indian Apparel GST Calculation Engine
 * Rule:
 * 1. For garments of sale value <= ₹1,000: Tax Rate = 5%
 * 2. For garments of sale value > ₹1,000: Tax Rate = 12%
 * 3. Intra-State (Customer State == Seller State): CGST (50%) + SGST (50%)
 * 4. Inter-State (Customer State != Seller State): IGST (100%)
 */
export function calculateApparelGST(
  items: CartItem[],
  destinationState: string = 'Karnataka',
  discountProportion: number = 0
): {
  totalTax: number;
  breakdowns: GSTBreakdown[];
  effectiveRateSummary: string;
} {
  const isInterState = destinationState.trim().toLowerCase() !== SELLER_STATE.toLowerCase();
  const breakdowns: GSTBreakdown[] = [];
  let totalTax = 0;

  for (const item of items) {
    // Net item price after apportioning discount
    const itemSubtotal = item.totalPrice * (1 - Math.min(Math.max(discountProportion, 0), 1));
    const unitPriceAfterDiscount = itemSubtotal / (item.quantity || 1);

    // GST Apparel Slab determination based on unit price
    const rate = unitPriceAfterDiscount <= 1000 ? 5 : 12;
    const taxAmount = Number(((itemSubtotal * rate) / 100).toFixed(2));
    totalTax += taxAmount;

    if (isInterState) {
      breakdowns.push({
        hsnCode: item.hsnCode || '6109',
        itemSubtotal: Number(itemSubtotal.toFixed(2)),
        applicableRate: rate,
        cgstRate: 0,
        cgstAmount: 0,
        sgstRate: 0,
        sgstAmount: 0,
        igstRate: rate,
        igstAmount: taxAmount,
        totalTax: taxAmount,
        isInterState: true,
      });
    } else {
      const halfTax = Number((taxAmount / 2).toFixed(2));
      breakdowns.push({
        hsnCode: item.hsnCode || '6109',
        itemSubtotal: Number(itemSubtotal.toFixed(2)),
        applicableRate: rate,
        cgstRate: rate / 2,
        cgstAmount: halfTax,
        sgstRate: rate / 2,
        sgstAmount: Number((taxAmount - halfTax).toFixed(2)),
        igstRate: 0,
        igstAmount: 0,
        totalTax: taxAmount,
        isInterState: false,
      });
    }
  }

  const distinctRates = Array.from(new Set(breakdowns.map(b => `${b.applicableRate}%`))).join(', ');

  return {
    totalTax: Number(totalTax.toFixed(2)),
    breakdowns,
    effectiveRateSummary: distinctRates ? `GST Rates Applied: ${distinctRates}` : 'No Tax',
  };
}

export const STRIPE_PAYMENT_URL = "https://buy.stripe.com/6oUcN6f1ccvYc1qdTv0RG01";

export function getCtaDestination(label: string): string {
  return /vibecall/i.test(label) ? "/buchen" : STRIPE_PAYMENT_URL;
}
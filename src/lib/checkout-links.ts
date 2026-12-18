export const STRIPE_PAYMENT_URL = "https://buy.stripe.com/8x24gA6r950p7Vh7QYcwg00";

export function getCtaDestination(label: string): string {
  return /vibecall/i.test(label) ? "/buchen" : STRIPE_PAYMENT_URL;
}
// Der Zahlungslink steht nicht mehr auf der Website: Carina schickt ihn nach dem Vibecall persönlich.
export const STRIPE_PAYMENT_URL = "https://buy.stripe.com/6oUcN6f1ccvYc1qdTv0RG01";

// Jeder Knopf auf der Website führt zur Buchung des kostenfreien Vibecalls.
export function getCtaDestination(_label: string): string {
  return "/buchen";
}

export type CurrencyCode =
  | "USD"
  | "LKR"
  | "GBP"
  | "EUR"
  | "INR"
  | "AUD"
  | "CAD"
  | "AED"
  | "SGD"
  | "JPY";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rateFromUsd: number;
  decimals: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", rateFromUsd: 1, decimals: 2 },
  LKR: { code: "LKR", symbol: "LKR ", name: "Sri Lankan Rupee", rateFromUsd: 300, decimals: 0 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", rateFromUsd: 0.79, decimals: 2 },
  EUR: { code: "EUR", symbol: "€", name: "Euro", rateFromUsd: 0.92, decimals: 2 },
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee", rateFromUsd: 84, decimals: 0 },
  AUD: { code: "AUD", symbol: "A$", name: "Australian Dollar", rateFromUsd: 1.54, decimals: 2 },
  CAD: { code: "CAD", symbol: "C$", name: "Canadian Dollar", rateFromUsd: 1.38, decimals: 2 },
  AED: { code: "AED", symbol: "AED ", name: "UAE Dirham", rateFromUsd: 3.67, decimals: 2 },
  SGD: { code: "SGD", symbol: "S$", name: "Singapore Dollar", rateFromUsd: 1.34, decimals: 2 },
  JPY: { code: "JPY", symbol: "¥", name: "Japanese Yen", rateFromUsd: 154, decimals: 0 },
};

const EURO_COUNTRIES = new Set([
  "AT", "BE", "CY", "EE", "FI", "FR", "DE", "GR", "HR", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES",
]);

export function currencyForCountry(countryCode: string | null | undefined): CurrencyCode {
  if (!countryCode) return "USD";
  const cc = countryCode.toUpperCase();
  if (cc === "LK") return "LKR";
  if (cc === "GB") return "GBP";
  if (cc === "IN") return "INR";
  if (cc === "AU") return "AUD";
  if (cc === "CA") return "CAD";
  if (cc === "AE") return "AED";
  if (cc === "SG") return "SGD";
  if (cc === "JP") return "JPY";
  if (EURO_COUNTRIES.has(cc)) return "EUR";
  return "USD";
}

export function formatCurrencyFromUsd(
  amountUsd: number,
  code: CurrencyCode = "USD"
): string {
  const cfg = CURRENCIES[code] || CURRENCIES.USD;
  const converted = amountUsd * cfg.rateFromUsd;
  return `${cfg.symbol}${converted.toLocaleString("en-US", {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  })}`;
}

export function formatCurrencyFromLkr(
  amountLkr: number,
  code: CurrencyCode = "USD"
): string {
  const amountUsd = amountLkr / CURRENCIES.LKR.rateFromUsd;
  return formatCurrencyFromUsd(amountUsd, code);
}

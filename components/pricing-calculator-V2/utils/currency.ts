import { CurrencyMode } from "../types"
import { FIXED_ASSUMPTIONS } from "./calculations"

export const formatCurrency = (amount: number, currencyMode: CurrencyMode) => {
  if (currencyMode === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount)
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
} 
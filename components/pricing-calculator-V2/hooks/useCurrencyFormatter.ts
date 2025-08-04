import { useMemo } from "react"
import { CurrencyMode } from "../types"
import { formatCurrency } from "../utils/currency"

export const useCurrencyFormatter = (currencyMode: CurrencyMode) => {
  const formatter = useMemo(() => {
    return (amount: number) => formatCurrency(amount, currencyMode)
  }, [currencyMode])

  return formatter
} 
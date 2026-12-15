export type CalculatorInput = {
  price: number;
  clientsPerWeek: number;
  newPrice: number;
  investment: number;
};

export type CalculatorResult = {
  monthlyNow: number;
  monthlyNew: number;
  monthlyDifference: number;
  sessionsToRecoup: number;
  clientsForSameIncome: number;
};

const WEEKS_PER_YEAR = 52;
const MONTHS_PER_YEAR = 12;

const monthly = (price: number, clientsPerWeek: number) =>
  Math.round((price * clientsPerWeek * WEEKS_PER_YEAR) / MONTHS_PER_YEAR);

export function calculate(input: CalculatorInput): CalculatorResult {
  const { price, clientsPerWeek, investment } = input;
  if (price <= 0) throw new RangeError("price must be greater than zero");

  const newPrice = Math.max(input.newPrice, price);
  const monthlyNow = monthly(price, clientsPerWeek);
  const monthlyNew = monthly(newPrice, clientsPerWeek);

  return {
    monthlyNow,
    monthlyNew,
    monthlyDifference: monthlyNew - monthlyNow,
    sessionsToRecoup: Math.ceil(investment / price),
    clientsForSameIncome: Math.ceil((price * clientsPerWeek) / newPrice),
  };
}

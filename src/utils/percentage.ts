/**
 * Calculates what percentage the first number represents of the second number
 * @param value - The value to calculate the percentage for
 * @param total - The total value (100%)
 * @returns The percentage that value represents of total
 * @example
 * getPercentage(20.098, 40.098) // returns ~50.12
 */
export const getPercentage = (value: number, total: number): number => {
  if (total === 0) {
    return 0;
  }
  return (value / total) * 100;
};

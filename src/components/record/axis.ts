export function axisYears(minYear: number, maxYear: number): number[] {
  const years: number[] = [];
  const first = minYear % 2 === 0 ? minYear : minYear + 1;

  for (let year = first; year <= maxYear; year += 2) years.push(year);

  if (!years.includes(minYear)) years.unshift(minYear);
  if (!years.includes(maxYear)) years.push(maxYear);

  return years;
}

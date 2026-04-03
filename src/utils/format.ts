export function formatCurrency(value: number) {
  return `Rs. ${value}`;
}

export function formatMinutes(value: number) {
  return `${value} min${value === 1 ? "" : "s"}`;
}

export function formatMinuteRange([min, max]: [number, number]) {
  return `${min}-${max} mins`;
}

export function formatRelativeSeconds(seconds: number) {
  if (seconds <= 5) {
    return "just now";
  }

  return `${seconds} sec ago`;
}

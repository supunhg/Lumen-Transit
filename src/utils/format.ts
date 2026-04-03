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

export function formatClockTime(totalMinutes: number) {
  const normalizedMinutes = ((totalMinutes % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalizedMinutes / 60);
  const minutes = normalizedMinutes % 60;
  const suffix = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  return `${hours12}:${minutes.toString().padStart(2, "0")} ${suffix}`;
}

export function subtractMinutesFromClock(clockMinutes: number, minutes: number) {
  return formatClockTime(clockMinutes - minutes);
}

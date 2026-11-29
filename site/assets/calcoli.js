export function expectedLoss(repetitions, amount, marginPercent) {
  return repetitions * amount * (marginPercent / 100);
}

export function annualDays(hoursPerDay) {
  return (hoursPerDay * 365) / 24;
}

export function feedScore(reaction, duration, reactionWeight, durationWeight) {
  return reaction * reactionWeight + duration * durationWeight;
}

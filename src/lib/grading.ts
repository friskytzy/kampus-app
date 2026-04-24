export function angkaToHuruf(n: number): string {
  if (n >= 85) return "A";
  if (n >= 80) return "AB";
  if (n >= 75) return "B";
  if (n >= 70) return "BC";
  if (n >= 65) return "C";
  if (n >= 50) return "D";
  return "E";
}

export function angkaToBobot(n: number): number {
  if (n >= 85) return 4.0;
  if (n >= 80) return 3.5;
  if (n >= 75) return 3.0;
  if (n >= 70) return 2.5;
  if (n >= 65) return 2.0;
  if (n >= 50) return 1.0;
  return 0;
}

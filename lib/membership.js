export const participation = ["Yes", "No"];
export const levels = ["Beginner", "Intermediate", "Advanced", "Competitive athlete"];

export function membershipSports(sports) {
  return sports.filter(s => s.active).map(s => s.name);
}

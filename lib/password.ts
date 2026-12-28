const common = ["password", "123456", "qwerty", "admin", "welcome", "letmein", "iloveyou", "pakistan"];
const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"] as const;

export function analyze(pw: string) {
  const tips: string[] = [];
  const length = [...pw].length;
  let score = length >= 20 ? 4 : length >= 15 ? 3 : length >= 12 ? 2 : length >= 8 ? 1 : 0;
  const categories = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(pw)).length;
  if (length < 15) tips.push("Use at least 15 characters. A passphrase of unrelated words works well.");
  if (common.some((c) => pw.toLowerCase().includes(c))) {
    score = Math.min(score, 1);
    tips.push("Remove common words and patterns.");
  }
  if (/(.)\1{3,}/u.test(pw) || (length > 0 && new Set(pw).size < 5)) {
    score = Math.min(score, 1);
    tips.push("Avoid repeating characters.");
  }
  if (length >= 12 && categories < 3) tips.push("Mix unrelated character types, or prefer a longer random passphrase.");
  if (length >= 12 && categories >= 3 && score < 3) tips.push("Increase the length to make guessing less practical.");
  return { score, label: labels[score], tips };
}

export const sets = { lowercase: "abcdefghijklmnopqrstuvwxyz", uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", numbers: "0123456789", symbols: "!@#$%^&*()-_=+[]{}?" };
export type SetName = keyof typeof sets;

function randomIndex(n: number) {
  const limit = Math.floor(2 ** 32 / n) * n; // rejection sampling avoids modulo bias
  const box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (box[0] >= limit);
  return box[0] % n;
}

export function generate(length: number, names: SetName[]) {
  if (!Number.isInteger(length) || length < 12 || length > 64 || names.length === 0) throw new Error("Choose 12 to 64 characters and at least one type.");
  const pool = names.map((n) => sets[n]).join("");
  let out: string;
  do out = Array.from({ length }, () => pool[randomIndex(pool.length)]).join("");
  while (!names.every((n) => [...out].some((c) => sets[n].includes(c))));
  return out;
}

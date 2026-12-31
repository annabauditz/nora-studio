export function validResultPrefix(value, stepCount) {
  const prefix = [];
  if (!Array.isArray(value)) return prefix;
  for (const item of value.slice(0, stepCount)) {
    if (typeof item !== "string" || !item.trim()) break;
    prefix.push(item);
  }
  return prefix;
}

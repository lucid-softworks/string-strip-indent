/** Removes the smallest indentation shared by every non-blank line. */
export function stripIndent(value: string): string {
  const parts = value.split("\n");
  const indents = parts
    .filter((line) => line.trim().length > 0)
    .map((line) => line.length - line.trimStart().length);
  if (indents.length === 0) return value;
  const width = Math.min(...indents);
  return parts.map((line) => line.slice(width)).join("\n");
}

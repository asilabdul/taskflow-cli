export function requireTitle(title: string): string {
  const trimmed = title.trim();
  if (!trimmed) throw new Error('title required');
  if (trimmed.length > 200) throw new Error('title too long');
  return trimmed;
}

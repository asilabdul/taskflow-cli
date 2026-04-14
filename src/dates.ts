export function parseDue(value: string | undefined): string | undefined {
  if (!value) return undefined;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`due date must be YYYY-MM-DD, got ${value}`);
  }
  return value;
}

export function isOverdue(due: string | undefined, status: string): boolean {
  if (!due || status === 'done') return false;
  const today = new Date().toISOString().slice(0, 10);
  return due < today;
}

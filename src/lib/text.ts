import type { CreditsSection, Paragraphs } from './types';

/** Split a text field into paragraphs at blank lines. */
export function paras(p: Paragraphs): string[] {
  const list = Array.isArray(p) ? p : (p ?? '').split(/\n\s*\n/);
  return list.map((s) => s.trim()).filter(Boolean);
}

/** Credits: names are comma-separated, and rows with the same role merge into one list. */
export function groupCredits(items: CreditsSection['items']) {
  const groups: { role: string; names: string[] }[] = [];
  for (const c of items ?? []) {
    const role = (c.role ?? '').trim();
    if (!role) continue;
    const names = (Array.isArray(c.names) ? c.names : (c.names ?? '').split(','))
      .map((n) => n.trim())
      .filter(Boolean);
    const g = groups.find((x) => x.role.toLowerCase() === role.toLowerCase());
    if (g) g.names.push(...names);
    else groups.push({ role, names });
  }
  return groups;
}

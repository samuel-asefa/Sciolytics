import type { ReactNode } from 'react';

/** Each file here holds the drawings for one guide, keyed by the name used in its "!dia" lines. */
export type DiagramSet = Record<string, () => ReactNode>;

const files = import.meta.glob<{ default: DiagramSet }>('./*.tsx');

export async function loadDiagrams(guideId: string): Promise<DiagramSet> {
  const file = files[`./${guideId}.tsx`];
  return file ? (await file()).default : {};
}

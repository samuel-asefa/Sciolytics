/** Every event that has a rule sheet: the 33 on the site plus this season's other trial events. */
import { Atom, Magnet, Syringe } from 'lucide-react';
import { EVENTS, type EventMeta } from './events';

/** wikiId doubles as the sheet id in src/data/rules/text */
export type RuleEvent = EventMeta & { wikiId: string };

const TRIAL = 'Featured Trial Event' as const;

/** Trial events we have rules for but no guide or questions yet. */
export const EXTRA_TRIALS: RuleEvent[] = [
  { name: 'Hydraulics', number: 0, slug: 'hydraulics', category: TRIAL, divisions: ['B', 'C'], kind: 'Build', icon: Syringe, color: '#1f7a94', wikiId: 'hydraulics' },
  { name: 'Junkyard Challenge', number: 0, slug: 'junkyard-challenge', category: TRIAL, divisions: ['C'], kind: 'Build', icon: Magnet, color: '#8c5a2e', wikiId: 'junkyard-challenge' },
  { name: 'Protein Builders', number: 0, slug: 'protein-builders', category: TRIAL, divisions: ['B'], kind: 'Hybrid', icon: Atom, color: '#8a4396', wikiId: 'protein-builders' },
];

export const RULE_EVENTS: RuleEvent[] = [...EVENTS.filter((e): e is RuleEvent => !!e.wikiId), ...EXTRA_TRIALS];

export const ruleEvent = (id?: string) => RULE_EVENTS.find(e => e.wikiId === id);

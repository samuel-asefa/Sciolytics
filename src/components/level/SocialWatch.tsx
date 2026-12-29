import { useEffect } from 'react';
import { stopTeams, useSocial, watchTeams, nameIn } from '../../lib/level/social';
import { useLevel } from '../../lib/level/store';
import { levelService } from '../../services/levelService';
import { useToast } from '../Toast';
import { useHeld } from './hold';

/** Listens for high fives and duels while you're signed in. Tells you once you're out of a test. */
export default function SocialWatch({ uid, quiet }: { uid: string; quiet: boolean }) {
  const { ready, me } = useLevel();
  const { teams } = useSocial();
  const held = useHeld();
  const toast = useToast();

  useEffect(() => { if (ready) void watchTeams(uid); }, [ready, uid]);
  useEffect(() => () => stopTeams(), [uid]);

  useEffect(() => {
    if (quiet || held) return;
    for (const t of teams) {
      if (!t.cheers.length || !Object.keys(t.names).length) continue;
      if (!me.quiet) {
        const who = [...new Set(t.cheers.map(c => nameIn(t, c.from).split(' ')[0]))];
        toast(`High five from ${who.length > 2 ? `${who[0]}, ${who[1]} and ${who.length - 2} more` : who.join(' and ')}!`);
      }
      void levelService.sawCheers(t.team.id, t.cheers.map(c => c.id)).catch(console.error);
    }
  }, [teams, quiet, held, toast, me.quiet]);
  return null;
}

import { Core, tr } from '../core';
import { useFarm } from '../farm';
import { Band, Panel, Taught } from '../parts';

/** All lessons of one minute, by topic (F141). */
export function LearnPage() {
    const { birds, cattle } = useFarm();
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/graduation-cap" title={tr('শেখা', 'Learn')} under={tr('এক মিনিট করে, কাজ ধরে ধরে। সাধারণ নিয়ম, পশুপাখি অসুস্থ হলে ডাক্তারকে দেখান।', 'A minute each, by the work. General rules; when an animal is sick, call the vet.')} />
            <Panel className="lessons">
                {Core.lessons().flatMap((g) => g.lessons.map((l) => <Taught key={l.id} lesson={l} icon={g.icon} topic={g.title} />))}
            </Panel>
        </div>
    );
}

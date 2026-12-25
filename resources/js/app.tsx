import { StrictMode, useEffect, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Core, Say, tr } from './core';
import { call, csrf, FarmProvider, laying, Trouble, url, useFarm } from './farm';
import { useWriting } from './forms';
import { Ask, Button, cx, Empty, Loading, Opening, Pic, useOpen } from './parts';
import { CardPage, DeathsPage, KeepPage, ResultsPage } from './pages/Birds';
import { BookPage } from './pages/Book';
import { EggsPage, PlansPage } from './pages/Eggs';
import { AnimalPage, AnimalsPage, FatteningPage, HerdPage, LeftPage } from './pages/Cattle';
import { BatchPage, FarmPage, Gone, UnitPage } from './pages/FarmPages';
import { LearnPage } from './pages/Learn';
import { HistoryPage, WaitingPage } from './pages/History';
import { MilkPage } from './pages/Milk';
import { MoneyPage } from './pages/Money';
import { AskPage, OthersPage } from './pages/Asking';
import { AroundPage } from './pages/Around';
import { ShelfPage, shelfIcons, shelfPath, useShelves, type Shelf } from './pages/Books';
import { ClientPage, ClientsPage, JoinPage } from './pages/Dealers';
import { PartyPage } from './pages/Debts';
import { AheadPage, BalancePage, BuyersPage, FeedsPage, ProfitPage } from './pages/Reports';
import { CalendarPage, OwnerPage, WhatIfPage } from './pages/Owner';
import { PeoplePage } from './pages/People';
import { FarmsPage, SettingsPage } from './pages/Settings';
import { BringPage } from './pages/Bring';
import { TakePage } from './pages/Take';
import { TodayPage } from './pages/Today';
import { Link, usePath } from './route';

type Place = { to: string; words: string; icon: string; count?: number; also?: RegExp };

function usePlaces(): Place[][] {
    const { s, can, birds, cattle, desk, setting } = useFarm();
    const waiting = (s.waiting ?? []).filter((w) => w.status === 'review').length;
    const sees = can('see.production') && !desk;
    const words: Record<Shelf, string> = { health: tr('স্বাস্থ্য', 'Health'), safety: tr('জৈব নিরাপত্তা', 'Biosecurity'), store: tr('মজুদ', 'Store'), money: tr('দেনা-পাওনা', 'Debts'), clients: tr('পরিদর্শন ও তোলা', 'Visits and liftings'), staff: tr('কর্মী', 'Workers'), office: tr('কাগজপত্র', 'Papers') };
    const shelf = Object.fromEntries(useShelves().map(({ shelf: x }) => [x, { to: shelfPath(x), words: words[x], icon: shelfIcons[x], also: new RegExp(`^${shelfPath(x)}/${x === 'money' ? '|^/party/' : ''}`) }])) as Partial<Record<Shelf, Place>>;
    const these = (...x: Shelf[]) => x.flatMap((k) => shelf[k] ?? []);
    return [
        [
            { to: '/', words: tr('আজ', 'Today'), icon: 'ui/house-line' },
            ...(sees && can('see.money') ? [{ to: '/owner', words: tr('এক নজরে', 'At a glance'), icon: 'ui/eye', also: /^\/others$/ }] : []),
            ...(sees && setting('ask_own', false) ? [{ to: '/ask', words: tr('নিজের তথ্যকে প্রশ্ন', 'Ask your numbers'), icon: 'ui/question' }] : []),
            ...(desk ? [{ to: '/clients', words: tr('খামারিরা', 'Farmers'), icon: 'farm/shed', also: /^\/client\// }, ...these('clients')] : []),
            ...(sees ? [{ to: '/book', words: tr('খাতা', 'The book'), icon: 'ui/note-pencil' }, { to: '/farm', words: tr('খামার', 'The farm'), icon: 'farm/shed', also: /^\/(batch|unit|keep)\/|^\/deaths$/ }] : []),
            ...(sees && laying(s.batches).length ? [{ to: '/eggs', words: tr('ডিম', 'Eggs'), icon: 'farm/egg', also: /^\/eggs\// }] : []),
            ...(sees && cattle ? [{ to: '/animals', words: tr('পশু', 'Animals'), icon: 'farm/cow', also: /^\/(animal\/|herd$|milk$|fattening$|left$)/ }] : []),
            ...these('health', 'safety', 'store'),
            ...(can('expense') || can('buy') || can('see.money') ? [{ to: '/money', words: tr('টাকা', 'Money'), icon: 'ui/wallet', also: /^\/money\// }] : []),
            ...these('money'),
            ...(birds && s.past ? [{ to: '/results', words: tr('ফলাফল', 'Results'), icon: 'ui/chart-line-up', also: /^\/card\// }] : []),
            ...(birds && s.plans ? [{ to: '/plans', words: tr('পরিকল্পনা', 'Plans'), icon: 'ui/calendar-check' }] : []),
            ...(sees ? [{ to: '/calendar', words: tr('ক্যালেন্ডার', 'Calendar'), icon: 'ui/calendar-blank' }] : []),
            ...these('staff', 'office'),
            ...(!desk && Core.reports().kinds.length ? [{ to: '/reports', words: tr('রিপোর্ট', 'Reports'), icon: 'ui/file-pdf', also: /^\/reports\// }] : []),
        ],
        [
            ...(can('accept') && (s.waiting ?? []).length ? [{ to: '/waiting', words: tr('সিদ্ধান্ত দরকার', 'To decide'), icon: 'ui/question', count: waiting }] : []),
            { to: '/history', words: tr('ইতিহাস', 'History'), icon: 'ui/clock-counter-clockwise' },
            ...(can('people') ? [{ to: '/people', words: tr('কর্মী ও ফোন', 'People'), icon: 'ui/users-three' }] : []),
            ...(can('farm.manage') && !desk ? [{ to: '/bring', words: tr('Excel থেকে আনা', 'Bring from Excel'), icon: 'ui/upload-simple' }] : []),
            { to: '/farms', words: tr('সব খামার', 'All farms'), icon: 'ui/squares-four' },
            ...(Core.lessons().length ? [{ to: '/learn', words: tr('শেখা', 'Learn'), icon: 'ui/graduation-cap' }] : []),
            { to: '/settings', words: tr('সেটিংস', 'Settings'), icon: 'ui/gear-six' },
        ],
    ];
}

function Page({ path }: { path: string }) {
    const { s, can, cattle, desk, setting } = useFarm();
    const [, first, id] = path.split('/');
    const sees = can('see.production');
    switch (first) {
        case '': return <TodayPage />;
        case 'book': return sees ? <BookPage /> : <Gone />;
        case 'farm': return sees ? <FarmPage /> : <Gone />;
        case 'batch': return <BatchPage key={id} id={id} />;
        case 'keep': return can('see.money') ? <KeepPage key={id} id={id} /> : <Gone />;
        case 'deaths': return sees ? <DeathsPage /> : <Gone />;
        case 'eggs': return sees ? <EggsPage key={id} id={id} /> : <Gone />;
        case 'results': return s.past ? <ResultsPage /> : <Gone />;
        case 'card': return <CardPage key={id} id={id} />;
        case 'owner': return sees && can('see.money') && !desk ? <OwnerPage /> : <Gone />;
        case 'calendar': return sees && !desk ? <CalendarPage /> : <Gone />;
        case 'others': return sees && can('see.money') && !desk ? <OthersPage /> : <Gone />;
        case 'ask': return sees && !desk && setting('ask_own', false) ? <AskPage /> : <Gone />;
        case 'reports': return !desk && Core.reports().kinds.length ? <TakePage key={id} span={id} /> : <Gone />;
        case 'bring': return can('farm.manage') && !desk ? <BringPage /> : <Gone />;
        case 'plans': return s.plans ? <PlansPage /> : <Gone />;
        case 'unit': return <UnitPage key={id} id={id} />;
        case 'animals': return sees ? <AnimalsPage /> : <Gone />;
        case 'animal': return <AnimalPage key={id} id={id} />;
        case 'herd': return sees && cattle ? <HerdPage /> : <Gone />;
        case 'milk': return s.milk_days && cattle ? <MilkPage /> : <Gone />;
        case 'fattening': return sees && cattle ? <FatteningPage /> : <Gone />;
        case 'left': return s.gone ? <LeftPage /> : <Gone />;
        case 'money':
            if (!id) return can('expense') || can('buy') || can('see.money') ? <MoneyPage /> : <Gone />;
            return (can('see.money') && { profit: <ProfitPage />, ahead: <AheadPage />, whatif: <WhatIfPage />, balance: <BalancePage />, buyers: can('see.debts') && <BuyersPage />, feeds: <FeedsPage /> }[id]) || <Gone />;
        case 'health': case 'safety': case 'store': case 'staff': return <ShelfPage key={first} shelf={first} at={id} />;
        case 'clients': return desk ? <ClientsPage /> : <Gone />;
        case 'client': return desk ? <ClientPage key={id} id={id} /> : <Gone />;
        case 'visits': return <ShelfPage key="visits" shelf="clients" at={id} />;
        case 'join': return <JoinPage secret={id} />;
        case 'papers': return <ShelfPage key="papers" shelf="office" at={id} />;
        case 'debts': return <ShelfPage key="debts" shelf="money" at={id} />;
        case 'party': return <PartyPage key={id} id={id} />;
        case 'around': return <AroundPage />;
        case 'waiting': return can('accept') ? <WaitingPage /> : <Gone />;
        case 'history': return <HistoryPage />;
        case 'people': return can('people') ? <PeoplePage /> : <Gone />;
        case 'farms': return <FarmsPage />;
        case 'learn': return Core.lessons().length ? <LearnPage /> : <Gone />;
        case 'settings': return <SettingsPage />;
        default: return <Gone />;
    }
}

function WriteMenu({ narrow }: { narrow: boolean }) {
    const open = useOpen();
    const list = useWriting();
    const menu = useRef<HTMLDivElement>(null);
    if (!list.length) return null;
    return (
        <>
            <button type="button" className="button main write" popoverTarget="write-menu" aria-label={tr('লিখুন', 'Write')}><Pic name="ui/plus" size={22} />{!narrow && tr('লিখুন', 'Write')}</button>
            <div id="write-menu" className="menu" popover="auto" ref={menu}>
                {list.map((x) => (
                    <button type="button" key={x.key} onClick={() => { menu.current?.hidePopover(); open(x.form); }}><Pic name={x.icon} size={28} />{x.words}</button>
                ))}
            </div>
        </>
    );
}

function Shell() {
    const { s, choices, choose, trouble, reload, desk } = useFarm();
    const path = usePath();
    const [drawer, setDrawer] = useState<ReactNode>(null);
    const narrow = choices.narrow;
    const places = usePlaces();
    const now = places.flat().find((p) => (p.to === '/' ? path === '/' : path === p.to || p.also?.test(path)));
    const main = useRef<HTMLElement>(null);
    useEffect(() => {
        document.title = `${now?.words ?? (choices.lang === 'en' ? s.face?.title_en ?? s.face?.name_en : s.face?.title ?? s.face?.name) ?? tr('খামার', 'Farm')} · ${s.farm.name}`;
    }, [now?.words, s.farm.name, s.face, choices.lang]);
    const first = useRef(true);
    useEffect(() => {
        // After going to another page the keyboard and a screen reader begin at its top.
        if (!first.current) main.current?.focus({ preventScroll: true });
        first.current = false;
        setDrawer(null);
    }, [path]);
    return (
        <Opening value={setDrawer}>
            <div className={cx('shell', narrow && 'narrow')}>
                <nav className="side" aria-label={tr('প্রধান', 'Main')}>
                    <Link to={desk ? '/clients' : '/farm'} className="roof" title={s.farm.name}><img src={s.face?.icon ?? s.face?.mark ?? url('icon.svg')} alt="" width="40" height="40" /><b>{s.farm.name}</b></Link>
                    <WriteMenu narrow={narrow} />
                    <div className="places">{places.map((group, i) => (
                        <ul key={i}>
                            {group.map((p) => (
                                <li key={p.to}>
                                    <Link to={p.to} aria-current={now === p ? 'page' : undefined} title={narrow ? p.words : undefined}><Pic name={p.icon} size={26} /><span>{p.words}</span>{!!p.count && <em>{Say.number(p.count)}</em>}</Link>
                                </li>
                            ))}
                        </ul>
                    ))}</div>
                    <form method="post" action={url('logout')} className="me">
                        <input type="hidden" name="_token" value={csrf} />
                        <span className="me-words"><b>{s.me.name}</b><small>{Core.role(s.me.role)}</small></span>
                        <button type="submit" className="button bare only" aria-label={tr('বের হন', 'Sign out')} title={tr('বের হন', 'Sign out')}><Pic name="ui/sign-out" size={22} /></button>
                    </form>
                    <button type="button" className="side-handle" onClick={() => choose({ narrow: !narrow })} aria-expanded={!narrow} aria-label={narrow ? tr('পাশের তালিকা বড় করুন', 'Widen the side list') : tr('পাশের তালিকা ছোট করুন', 'Narrow the side list')}>
                        <Pic name={narrow ? 'ui/caret-right' : 'ui/caret-left'} size={16} />
                    </button>
                </nav>
                <main ref={main} tabIndex={-1}>
                    {trouble && (
                        <div className="trouble" role="alert">
                            <Pic name={trouble.code === 'sign_in' ? 'ui/lock-key' : 'ui/cloud-slash'} size={24} />
                            <p>{trouble.code === 'network' ? tr('নেট নেই। যা দেখছেন তা শেষবার আনা তথ্য; নেট এলে নিজে নতুন হবে।', 'No network. What you see is from the last time; it renews itself.') : trouble.message}</p>
                            {trouble.code === 'sign_in' ? <a className="button quiet" href={url('login')} target="_blank" rel="noreferrer">{tr('আবার প্রবেশ করুন', 'Sign in again')}</a> : <Button onClick={() => void reload()}>{tr('আবার চেষ্টা', 'Try again')}</Button>}
                        </div>
                    )}
                    <SampleNote />
                    <GoesNote />
                    <Page path={path} />
                </main>
            </div>
            {drawer}
        </Opening>
    );
}

/** Says on every page that nothing here is real (F142), and is the way out. */
function SampleNote() {
    const { s } = useFarm();
    const open = useOpen();
    if (!s.farm.sample) return null;
    const own = s.farm.sample === 'own';
    return (
        <div className="trouble sample">
            <Pic name="ui/eye" size={24} />
            <p>{own ? tr('এটি নমুনা খামার, সব তথ্য বানানো। ইচ্ছামতো লিখে দেখুন, নিজের খামারে কিছু বদলাবে না।', 'This is a sample farm and everything in it is invented. Write what you like, your own farm stays as it is.')
                : tr('এটি নমুনা খামার, সব তথ্য বানানো। ঘুরে দেখুন, এখানে কিছু সেভ হয় না।', 'This is a sample farm and everything in it is invented. Look around; nothing is saved here.')}</p>
            {own ? <Button onClick={() => open(<EndSample />)}>{tr('নমুনা মুছুন', 'Throw it away')}</Button> : <a className="button quiet" href={url('login')}>{tr('নিজের খামার খুলুন', 'Open your own farm')}</a>}
        </div>
    );
}

/** Everybody in the farm sees that it goes, and the owner calls it off. */
function GoesNote() {
    const { s, reload, tell } = useFarm();
    if (!s.erase_at) return null;
    const day = Say.date(new Date((s.erase_at + 6 * 3600) * 1000).toISOString().slice(0, 10));
    const stay = async () => {
        try {
            await call('POST', 'account/leave', { on: false });
            await reload();
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
    };
    return (
        <div className="trouble" role="alert">
            <Pic name="ui/trash" size={24} />
            <p>{tr(`${day} তারিখে এই অ্যাকাউন্টের সব খামার ও তথ্য মুছে যাবে।`, `All farms and data of this account are deleted on ${day}.`)}</p>
            {s.me.role === 'owner' && <Button onClick={() => void stay()}>{tr('মোছা বাতিল করুন', 'Call it off')}</Button>}
        </div>
    );
}

function EndSample() {
    const open = useOpen();
    return (
        <Ask alarm title={tr('নমুনা খামার মুছবেন?', 'Throw the sample farm away?')} yes={tr('মুছে ফেলুন', 'Throw it away')} onClose={() => open(null)}
            words={tr('এতে যা লিখেছেন তাও যাবে। নিজের খামারের কিছু বদলাবে না।', 'What you wrote in it goes too. Nothing changes in your own farm.')}
            onYes={async () => {
                await call('POST', 'farms/sample/end');
                location.href = url('');
            }} />
    );
}

function Closed({ trouble, again }: { trouble: Trouble; again: () => void }) {
    useEffect(() => {
        if (trouble.code === 'sign_in') location.href = url('login');
    }, [trouble]);
    const net = trouble.code === 'network';
    return (
        <div className="alone">
            <Empty icon={net ? 'ui/cloud-slash' : 'ui/lock-key'} title={net ? tr('খামার আনা গেল না', 'The farm could not be brought') : tr('এখন খোলা যাচ্ছে না', 'This does not open now')} words={trouble.message}>
                <Button kind="main" icon="ui/arrows-clockwise" onClick={again}>{tr('আবার চেষ্টা করুন', 'Try again')}</Button>
                {!net && <form method="post" action={url('logout')}><input type="hidden" name="_token" value={csrf} /><button className="button quiet" type="submit">{tr('বের হন', 'Sign out')}</button></form>}
            </Empty>
        </div>
    );
}

createRoot(document.getElementById('farm')!).render(
    <StrictMode>
        <FarmProvider loading={<div className="shell"><div className="side" /><main><div className="page"><div className="band" /><div className="panel"><Loading /></div></div></main></div>} closed={(t, again) => <Closed trouble={t} again={again} />}>
            <Shell />
        </FarmProvider>
    </StrictMode>,
);

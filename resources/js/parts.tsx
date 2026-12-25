import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Core, Say, tr, type Lesson } from './core';
import { Trouble, useFarm } from './farm';
import { parseFixed, plainFixed } from './numbers';
import { Link } from './route';

const files = import.meta.glob<string>('../../shared/icons/*/*.svg', { query: '?raw', import: 'default', eager: true });
const drawings = Object.fromEntries(
    Object.entries(files).map(([path, svg]) => [
        path.replace(/^.*icons\/(.*)\.svg$/, '$1'),
        // The line takes the colour of the text, and the filled part the tint of its place.
        svg.replace(/#1F1B16/gi, 'currentColor').replace(/#FFC21A/gi, 'var(--tint)'),
    ]),
);

/** A drawing of the farm (`farm/cow`) or of a common thing (`ui/bell`). With a label it speaks, without one it is only seen. */
export function Pic({ name, size = 24, label, tone }: { name: string; size?: number; label?: string; tone?: 'milk' }) {
    return (
        <span
            className={tone === 'milk' ? 'pic milk' : 'pic'}
            style={{ width: size, height: size }}
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            dangerouslySetInnerHTML={{ __html: drawings[name] ?? '' }}
        />
    );
}

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ');

export function Button({ icon, children, kind = 'quiet', ...rest }: { icon?: string; children?: ReactNode; kind?: 'main' | 'quiet' | 'bare' | 'alarm' } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button type="button" {...rest} className={cx('button', kind, !children && 'only', rest.className)}>
            {icon && <Pic name={icon} size={20} />}
            {children}
        </button>
    );
}

/** The coloured top of a page: yolk where it is about birds, milk where it is about cattle. */
export function Band({ title, under, icon, dairy, children, actions }: { title: string; under?: ReactNode; icon?: string; dairy?: boolean; children?: ReactNode; actions?: ReactNode }) {
    return (
        <header className={cx('band', dairy && 'dairy')}>
            <div className="band-row">
                {icon && <Pic name={icon} size={44} tone={dairy ? 'milk' : undefined} />}
                <div className="band-words">
                    <h1>{title}</h1>
                    {under && <p>{under}</p>}
                </div>
                {actions && <div className="band-actions">{actions}</div>}
            </div>
            {children}
        </header>
    );
}

export function Panel({ title, under, action, children, className }: { title?: ReactNode; under?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
    return (
        <section className={cx('panel', className)}>
            {title && (
                <div className="panel-head">
                    <div>
                        <h2>{title}</h2>
                        {under && <p>{under}</p>}
                    </div>
                    {action}
                </div>
            )}
            {children}
        </section>
    );
}

/** One line of a list. It leads somewhere, does something, or only says something. */
export function Line({ icon, title, under, value, tone, held, to, onClick, dairy, after }: {
    icon?: string; title: ReactNode; under?: ReactNode; value?: ReactNode; tone?: 'watch' | 'alarm' | 'soft'; held?: boolean; to?: string; onClick?: () => void; dairy?: boolean; after?: ReactNode;
}) {
    const inside = (
        <>
            {icon && <Pic name={icon} size={30} tone={dairy ? 'milk' : undefined} />}
            <span className="line-words">
                <span className="line-title">{title}</span>
                {under && <span className="line-under">{under}</span>}
            </span>
            {value !== undefined && value !== null && <span className={cx('line-value', tone)}>{value}</span>}
            {(to || onClick) && <Pic name="ui/caret-right" size={16} />}
        </>
    );
    const name = cx('line', held && 'held');
    return (
        <li className="row">
            {to ? (
                <Link to={to} className={name}>{inside}</Link>
            ) : onClick ? (
                <button type="button" className={name} onClick={onClick}>{inside}</button>
            ) : (
                <div className={name}>{inside}</div>
            )}
            {after}
        </li>
    );
}

export function Empty({ icon, title, words, children }: { icon: string; title: string; words?: string; children?: ReactNode }) {
    return (
        <div className="empty">
            <Pic name={icon} size={56} />
            <h3>{title}</h3>
            {words && <p>{words}</p>}
            {children}
        </div>
    );
}

/** The shape of a list, so that nothing jumps when it comes. */
export function Loading({ rows = 6 }: { rows?: number }) {
    return (
        <div className="loading" role="status" aria-label={tr('আনা হচ্ছে', 'Loading')}>
            {Array.from({ length: rows }, (_, i) => (
                <span key={i} />
            ))}
        </div>
    );
}

/** Something that only this page asks from the server: waiting, wrong with a way to try again, or there. */
export function useServer<T>(load: () => Promise<T>, on: unknown[]) {
    const [got, setGot] = useState<T | null>(null);
    const [wrong, setWrong] = useState<Trouble | null>(null);
    const [turn, setTurn] = useState(0);
    useEffect(() => {
        let here = true;
        setWrong(null);
        load().then((v) => here && setGot(v), (e: Trouble) => here && setWrong(e));
        return () => {
            here = false;
        };
    }, [...on, turn]);
    return { got, setGot, wrong, again: () => setTurn((t) => t + 1) };
}

export function Failed({ trouble, again }: { trouble: Trouble; again: () => void }) {
    return (
        <Empty icon="ui/cloud-slash" title={tr('এখন দেখা যাচ্ছে না', 'Not to be seen now')} words={trouble.message}>
            <Button kind="main" icon="ui/arrows-clockwise" onClick={again}>{tr('আবার চেষ্টা করুন', 'Try again')}</Button>
        </Empty>
    );
}

/** Opens a drawer over the page, or closes it with null. */
export const Opening = createContext<(what: ReactNode) => void>(() => {});
export const useOpen = () => useContext(Opening);

// ---- forms, in a drawer beside the page they belong to

/** A lesson of one minute, closed until somebody wants it. */
export function Taught({ lesson, icon = 'ui/graduation-cap', topic }: { lesson: Lesson; icon?: string; topic?: string }) {
    return (
        <details className="taught">
            <summary><Pic name={icon} size={topic ? 30 : 22} /><span>{lesson.title}{topic && <small>{topic}</small>}</span></summary>
            <ol className="steps">{lesson.steps.map((x) => <li key={x}>{x}</li>)}</ol>
        </details>
    );
}

/** `about` is the type of the entry that is written here. What has been taught about that work stands above the form (F141). */
export function Drawer({ title, under, icon, onClose, children, wide, dairy, about }: { about?: string; title: string; under?: ReactNode; icon?: string; onClose: () => void; children: ReactNode; wide?: boolean; dairy?: boolean }) {
    const box = useRef<HTMLDialogElement>(null);
    const name = useId();
    useLayoutEffect(() => {
        const d = box.current!;
        // From the menu of the "write" button the focus comes from a line that is hidden by now.
        const from = (document.activeElement?.checkVisibility() && document.activeElement !== document.body ? document.activeElement : document.querySelector('.write')) as HTMLElement | null;
        d.showModal();
        d.querySelector<HTMLInputElement>('.form-fields :is(textarea, input[type=text], input:checked)')?.focus();
        return () => {
            d.close();
            from?.focus({ preventScroll: true });
        };
    }, []);
    return (
        <dialog ref={box} className={cx('drawer', wide && 'wide')} aria-labelledby={name} onCancel={(e) => { e.preventDefault(); onClose(); }}>
            <div className={cx('band small', dairy && 'dairy')}>
                <div className="band-row">
                    {icon && <Pic name={icon} size={32} tone={dairy ? 'milk' : undefined} />}
                    <div className="band-words">
                        <h2 id={name}>{title}</h2>
                        {under && <p>{under}</p>}
                    </div>
                    <Button kind="bare" icon="ui/x" onClick={onClose} aria-label={tr('বন্ধ করুন', 'Close')} />
                </div>
            </div>
            {about && Core.learn(about).map((l) => <Taught key={l.id} lesson={l} />)}
            {children}
        </dialog>
    );
}

/**
 * A form stays open, with everything typed, until the server has taken it.
 * `save` may answer with a question that has to be agreed to first, and is then called again with `sure`.
 */
export type Question = { title: string; words: string; yes: string; alarm?: boolean };

export function Form({ children, ready = true, save, onDone, go: words, lacks, stop }: { stop?: string | null; children: ReactNode; ready?: boolean; lacks?: string | null; save: (sure: boolean) => Promise<Question | void>; onDone: () => void; go?: string }) {
    const [busy, setBusy] = useState(false);
    const [wrong, setWrong] = useState<string | null>(null);
    const [question, setQuestion] = useState<Question | null>(null);
    const run = async (sure: boolean) => {
        setBusy(true);
        setWrong(null);
        try {
            const ask = await save(sure);
            if (ask) setQuestion(ask);
            else onDone();
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            setQuestion(null);
            setWrong(e.message);
        } finally {
            setBusy(false);
        }
    };
    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // A slip in one field holds back the whole form, or its number would silently be missing.
        const slip = e.currentTarget.querySelector<HTMLInputElement>('input:invalid');
        if (slip) return slip.focus();
        if (ready && !stop && !busy) void run(question !== null);
    };
    return (
        <form className="form" onSubmit={submit} noValidate>
            <div className="form-fields" onInput={() => question && setQuestion(null)}>{children}</div>
            <div className="form-foot">
                {wrong && <p className="wrong" role="alert">{wrong}</p>}
                {question && (
                    <div className={cx('question', question.alarm && 'alarm')} role="alert">
                        <strong>{question.title}</strong>
                        <p>{question.words}</p>
                    </div>
                )}
                {stop && <p className="wrong">{stop}</p>}
                {lacks && <p className="hint">{tr(`বাকি: ${lacks}`, `Still needed: ${lacks}`)}</p>}
                <button type="submit" className="button main big" disabled={!ready || !!stop || busy}>
                    {busy ? tr('সেভ হচ্ছে', 'Saving') : (question?.yes ?? words ?? tr('সেভ করুন', 'Save'))}
                </button>
            </div>
        </form>
    );
}

export function Field({ title, hint, children }: { title: ReactNode; hint?: ReactNode; children: ReactNode }) {
    return (
        <label className="field">
            <span className="field-title">{title}</span>
            {children}
            {hint && <span className="field-hint">{hint}</span>}
        </label>
    );
}

export function TextField({ title, hint, value, onChange, ...rest }: { title: string; hint?: ReactNode; value: string; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'title' | 'value' | 'onChange'>) {
    return (
        <Field title={title} hint={hint}>
            <input type="text" autoComplete="off" {...rest} value={value} onChange={(e) => onChange(e.target.value)} />
        </Field>
    );
}

/** A whole number of 1/10^places, typed in either kind of digits. A slip is shown and is never sent as something else. */
export function NumberField({ title, hint, unit, value, onChange, places = 0, before, }: {
    title: string; hint?: ReactNode; unit?: string; value: number | null; onChange: (v: number | null) => void; places?: number; before?: number | null;
}) {
    const show = (v: number | null) => (v === null ? '' : Say.digits(plainFixed(v, places)));
    const [text, setText] = useState(() => show(value));
    const last = useRef(value);
    // Set from outside, such as by "like yesterday".
    if (last.current !== value) {
        last.current = value;
        if ((text === '' ? null : parseFixed(text, places)) !== value) setText(show(value));
    }
    const bad = text.trim() !== '' && parseFixed(text, places) === null;
    return (
        <label className={cx('field number', bad && 'bad')}>
            <span className="field-title">{title}</span>
            <span className="number-box">
                <input
                    ref={(i) => i?.setCustomValidity(bad ? 'number' : '')}
                    type="text" inputMode={places ? 'decimal' : 'numeric'} autoComplete="off" value={text} aria-invalid={bad}
                    placeholder={before !== undefined && before !== null ? show(before) : undefined}
                    onChange={(e) => {
                        setText(e.target.value);
                        onChange((last.current = e.target.value.trim() === '' ? null : parseFixed(e.target.value, places)));
                    }}
                />
                {unit && <span className="unit">{unit}</span>}
            </span>
            {bad ? <span className="field-hint watch">{tr('শুধু সংখ্যা লিখুন', 'Write a number')}</span> : hint && <span className="field-hint">{hint}</span>}
        </label>
    );
}

export type Choice<T> = { value: T; words: string; icon?: string };

/** With `onClear` a second press on the chosen one takes the answer back. */
export function Pick<T extends string | number | boolean | null>({ title, choices, chosen, onPick, many, onClear }: { title?: string; choices: Choice<T>[]; chosen: T[]; onPick: (v: T) => void; many?: boolean; onClear?: () => void }) {
    const name = useId();
    return (
        <fieldset className="pick">
            {title && <legend className="field-title">{title}</legend>}
            <div>
                {choices.map((c) => (
                    <label key={String(c.value)} className={cx('chip', chosen.includes(c.value) && 'on')}>
                        <input type={many ? 'checkbox' : 'radio'} name={name} checked={chosen.includes(c.value)} onChange={() => onPick(c.value)} onClick={() => !many && chosen.includes(c.value) && onClear?.()} />
                        {c.icon && <Pic name={c.icon} size={22} />}
                        {c.words}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export function DayField({ title, day, onChange, first, ahead }: { title: string; day: string; onChange: (d: string) => void; first?: string; ahead?: boolean }) {
    const { s } = useFarm();
    return (
        <Field title={title} hint={day ? Say.when(day) : undefined}>
            <input type="date" value={day} min={first} max={ahead ? undefined : s.today} required onChange={(e) => e.target.value && onChange(e.target.value)} />
        </Field>
    );
}

/** Asks once before something that cannot be taken back, or that needs a reason. */
export function Ask({ title, words, yes, alarm, reason, onYes, onClose }: { title: string; words?: string; yes: string; alarm?: boolean; reason?: boolean; onYes: (why: string) => Promise<void>; onClose: () => void }) {
    const [why, setWhy] = useState('');
    return (
        <Drawer title={title} icon={alarm ? 'ui/warning' : 'ui/question'} onClose={onClose}>
            <Form ready={!reason || why.trim().length >= 3} go={yes} onDone={onClose} save={() => onYes(why.trim())}>
                {words && <p className="lead">{words}</p>}
                {reason && <TextField title={tr('কারণ', 'Reason')} hint={tr('যেমন: ভুল শেড', 'Such as: wrong shed')} value={why} onChange={setWhy} />}
            </Form>
        </Drawer>
    );
}

/** Where a fact comes from. A web address in it becomes a link with the name of the site, not a line of signs. */
export function SourceWords({ of, bare }: { of: string; bare?: boolean }) {
    const address = of.match(/https?:\/\/\S+/)?.[0];
    const words = (address ? of.replace(address, '') : of).replace(/[\s,;:]+$/, '');
    return <>{!bare && tr('সূত্র: ', 'source: ')}{words}{address && <>{words && ', '}<a href={address} target="_blank" rel="noreferrer noopener">{new URL(address).hostname}</a></>}</>;
}

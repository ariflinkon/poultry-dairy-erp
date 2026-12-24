import { useRef, useState } from 'react';
import { Say, tr } from './core';
import { call, Trouble, url, useFarm, type State } from './farm';
import { Ask, Button, Panel, Pic, useOpen } from './parts';

const MOST = 1600;

/** Drawn again smaller: quicker to send, and the place where the camera stood is no longer inside. */
async function smaller(file: File): Promise<Blob | null> {
    const image = await createImageBitmap(file).catch(() => null);
    if (!image) return null;
    const by = Math.min(1, MOST / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * by);
    canvas.height = Math.round(image.height * by);
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    return new Promise((done) => canvas.toBlob(done, 'image/jpeg', 0.82));
}

/** Sends photos that belong to something, one after the other. */
function useSending() {
    const { s, reload, tell } = useFarm();
    const [busy, setBusy] = useState(false);
    const add = async (list: FileList, about: Record<string, string>) => {
        setBusy(true);
        try {
            for (const file of list) {
                const body = await smaller(file);
                if (!body) {
                    tell(tr(`${file.name} কোনো ছবি নয়, বা ব্রাউজার এটি খুলতে পারে না। JPG বা PNG দিন।`, `${file.name} is no picture that this browser can open. Use JPG or PNG.`));
                    continue;
                }
                const form = new FormData();
                form.append('id', crypto.randomUUID());
                form.append('work_date', s.today);
                for (const [k, v] of Object.entries(about)) form.append(k, v);
                form.append('file', body, 'photo.jpg');
                await call('POST', 'files', form);
            }
            await reload();
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        } finally {
            setBusy(false);
        }
    };
    return { busy, add };
}

export const PhotoOf = ({ id, alt = '' }: { id: string; alt?: string }) => <img src={url(`api/v1/files/${id}`)} loading="lazy" alt={alt} />;

const sides = ['left', 'face', 'right'] as const;
/** The newest photo of each side of an animal, by which it is known again (F039). */
export const portraits = (s: State, animal: string): Partial<Record<(typeof sides)[number], string>> =>
    Object.fromEntries(sides.flatMap((side) => (s.files ?? []).filter((f) => f.animal_id === animal && f.part === side).slice(0, 1).map((f) => [side, f.id])));

export function Portraits({ id }: { id: string }) {
    const { s, can } = useFarm();
    const { busy, add } = useSending();
    const pick = useRef<HTMLInputElement>(null);
    const [side, setSide] = useState<string>('face');
    const have = portraits(s, id), may = can('daily');
    if (!may && !Object.keys(have).length) return null;
    const names = { left: tr('বাঁ পাশ', 'Left side'), face: tr('মুখ', 'Face'), right: tr('ডান পাশ', 'Right side') };
    return (
        <Panel title={tr('চেনার ছবি', 'To know it by')} under={tr('মুখ ও দুই পাশ, বিমা ও চুরির সময় কাজে লাগে', 'Face and both sides, for insurance and theft')}>
            <input ref={pick} type="file" accept="image/*" hidden onChange={(e) => { if (e.target.files?.length) void add(e.target.files, { animal_id: id, part: side }); e.target.value = ''; }} />
            <div className="portraits">
                {sides.map((x) => (
                    <figure key={x}>
                        {have[x] ? <a href={url(`api/v1/files/${have[x]}`)} target="_blank" rel="noreferrer"><PhotoOf id={have[x]} alt={names[x]} /></a> : <span className="no-photo"><Pic name="ui/camera" size={28} /></span>}
                        <figcaption>{names[x]}{may && <button type="button" className="text-button" disabled={busy} onClick={() => { setSide(x); pick.current!.click(); }}>{busy && side === x ? tr('পাঠানো হচ্ছে', 'Sending') : have[x] ? tr('বদলান', 'Change') : tr('যোগ করুন', 'Add')}</button>}</figcaption>
                    </figure>
                ))}
            </div>
        </Panel>
    );
}

/** Photos and spoken notes that belong to a shed, a batch or an animal (F015). */
export function Photos({ field, id }: { field: 'unit_id' | 'batch_id' | 'animal_id' | 'about_id'; id: string }) {
    const { s, can, write } = useFarm();
    const open = useOpen();
    const pick = useRef<HTMLInputElement>(null);
    const { busy, add } = useSending();
    const files = (s.files ?? []).filter((f) => f[field] === id && !f.part);
    const remove = (file: string) =>
        open(
            <Ask title={tr('এই ছবি বা কথা সরাবেন?', 'Take this away?')} alarm yes={tr('সরিয়ে দিন', 'Take it away')} words={tr('ইতিহাসে থাকবে যে এটি ছিল।', 'The history still says that it was there.')}
                onClose={() => open(null)} onYes={async () => void (await write({ type: 'file.remove', data: { id: file } }, tr('সরানো হয়েছে', 'Taken away')))} />,
        );
    return (
        <Panel title={tr('ছবি ও কথা', 'Photos and notes')}
            action={can('daily') && <Button icon="ui/camera" disabled={busy} onClick={() => pick.current!.click()}>{busy ? tr('পাঠানো হচ্ছে', 'Sending') : tr('ছবি যোগ করুন', 'Add a photo')}</Button>}>
            <input ref={pick} type="file" accept="image/*" multiple hidden onChange={(e) => { if (e.target.files?.length) void add(e.target.files, { [field]: id }); e.target.value = ''; }} />
            {files.length === 0 && <p className="hint">{tr('অসুস্থ পশু, ঘা বা বিলের ছবি রাখলে পরে ডাক্তার বা হিসাবে কাজে লাগে। গত ৩০ দিনের ছবি এখানে থাকে।', 'A photo of a sick animal, a wound or a bill helps the vet and the books later. The last 30 days stand here.')}</p>}
            {files.length > 0 && (
                <div className="photos">
                    {files.map((f) => (
                        <figure key={f.id}>
                            {f.kind === 'photo' ? (
                                <a href={url(`api/v1/files/${f.id}`)} target="_blank" rel="noreferrer"><PhotoOf id={f.id} alt={tr(`${Say.when(f.work_date)}-এর ছবি`, `Photo of ${Say.when(f.work_date)}`)} /></a>
                            ) : (
                                <audio controls preload="none" src={url(`api/v1/files/${f.id}`)} />
                            )}
                            <figcaption>
                                {[Say.when(f.work_date), f.note].filter(Boolean).join(', ')}
                                {can('daily') && <Button kind="bare" icon="ui/trash" aria-label={tr('সরিয়ে দিন', 'Take it away')} onClick={() => remove(f.id)} />}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            )}
        </Panel>
    );
}

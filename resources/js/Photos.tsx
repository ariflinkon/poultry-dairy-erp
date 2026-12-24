import { useRef, useState } from 'react';
import { Say, tr } from './core';
import { call, Trouble, url, useFarm } from './farm';
import { Ask, Button, Panel, useOpen } from './parts';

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

/** Photos and spoken notes that belong to a shed, a batch or an animal (F015). */
export function Photos({ field, id }: { field: 'unit_id' | 'batch_id' | 'animal_id'; id: string }) {
    const { s, can, reload, tell, write } = useFarm();
    const open = useOpen();
    const pick = useRef<HTMLInputElement>(null);
    const [busy, setBusy] = useState(false);
    const files = (s.files ?? []).filter((f) => f[field] === id);
    const add = async (list: FileList) => {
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
                form.append(field, id);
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
    const remove = (file: string) =>
        open(
            <Ask title={tr('এই ছবি বা কথা সরাবেন?', 'Take this away?')} alarm yes={tr('সরিয়ে দিন', 'Take it away')} words={tr('ইতিহাসে থাকবে যে এটি ছিল।', 'The history still says that it was there.')}
                onClose={() => open(null)} onYes={async () => void (await write({ type: 'file.remove', data: { id: file } }, tr('সরানো হয়েছে', 'Taken away')))} />,
        );
    return (
        <Panel title={tr('ছবি ও কথা', 'Photos and notes')}
            action={can('daily') && <Button icon="ui/camera" disabled={busy} onClick={() => pick.current!.click()}>{busy ? tr('পাঠানো হচ্ছে', 'Sending') : tr('ছবি যোগ করুন', 'Add a photo')}</Button>}>
            <input ref={pick} type="file" accept="image/*" multiple hidden onChange={(e) => { if (e.target.files?.length) void add(e.target.files); }} />
            {files.length === 0 && <p className="hint">{tr('অসুস্থ পশু, ঘা বা বিলের ছবি রাখলে পরে ডাক্তার বা হিসাবে কাজে লাগে। গত ৩০ দিনের ছবি এখানে থাকে।', 'A photo of a sick animal, a wound or a bill helps the vet and the books later. The last 30 days stand here.')}</p>}
            {files.length > 0 && (
                <div className="photos">
                    {files.map((f) => (
                        <figure key={f.id}>
                            {f.kind === 'photo' ? (
                                <a href={url(`api/v1/files/${f.id}`)} target="_blank" rel="noreferrer"><img src={url(`api/v1/files/${f.id}`)} loading="lazy" alt={tr(`${Say.when(f.work_date)}-এর ছবি`, `Photo of ${Say.when(f.work_date)}`)} /></a>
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

import { useSyncExternalStore, type AnchorHTMLAttributes } from 'react';
import { url } from './farm';

const root = new URL(url('')).pathname.replace(/\/$/, '');
const read = () => location.pathname.slice(root.length) || '/';
const heard = new Set<() => void>();
const tell = () => heard.forEach((f) => f());
window.addEventListener('popstate', tell);

// Closing the window with something unsaved is asked about by the browser. Between pages nothing is lost.
let unsaved = false;
export const guard = (on: boolean) => {
    unsaved = on;
};
window.addEventListener('beforeunload', (e) => {
    if (unsaved) e.preventDefault();
});

export const usePath = () =>
    useSyncExternalStore((f) => {
        heard.add(f);
        return () => heard.delete(f);
    }, read);

export function go(to: string): void {
    history.pushState(null, '', root + to);
    tell();
    window.scrollTo(0, 0);
}

export function Link({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
    return (
        <a
            {...rest}
            href={root + to}
            onClick={(e) => {
                rest.onClick?.(e);
                if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                go(to);
            }}
        />
    );
}

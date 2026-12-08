export const reduced = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = <T extends Element>(root: ParentNode, sel: string): T => root.querySelector(sel) as T;
export const $$ = <T extends Element>(root: ParentNode, sel: string): T[] => Array.from(root.querySelectorAll<T>(sel));

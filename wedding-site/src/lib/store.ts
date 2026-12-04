import { useSyncExternalStore } from "react";
import { initialWishes, type Wish } from "@/data/wedding";

/** Tiny shared store: toast messages and the guest wishes wall. */
type State = { toast: string; toastId: number; wishes: Wish[]; opened: boolean };
let state: State = { toast: "", toastId: 0, wishes: initialWishes, opened: false };
const subs = new Set<() => void>();
const set = (patch: Partial<State>) => { state = { ...state, ...patch }; subs.forEach((s) => s()); };

export const store = {
  subscribe: (fn: () => void) => { subs.add(fn); return () => { subs.delete(fn); }; },
  get: () => state,
  toast(msg: string) { set({ toast: msg, toastId: state.toastId + 1 }); },
  addWish(w: Wish) { set({ wishes: [w, ...state.wishes] }); },
  setOpened(opened: boolean) { set({ opened }); },
};

export function useStore<T>(pick: (s: State) => T): T {
  return useSyncExternalStore(store.subscribe, () => pick(store.get()));
}

import { useStore } from "zustand";
import { useGridStoreContext } from "./GridProvider";
import type { GridStore } from "./createGridStore";

export function useGridStore<
    T extends { id: string | number },
    U
>(
    selector: (state: GridStore<T>) => U
) {

    const store = useGridStoreContext<T>();

    return useStore(store, selector);

}
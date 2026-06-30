import {
    createContext,
    useContext,
    useRef,
    useEffect,
    type ReactNode,
} from "react";

import { useStore } from "zustand";
import type { StoreApi } from "zustand";

import {
    createGridStore,
    type GridStore,
} from "./createGridStore";

import type { GridProps } from "../models/GridProps";

const GridStoreContext =
    createContext<StoreApi<GridStore<any>> | null>(null);

interface GridProviderProps<T extends { id: string | number }> {
    props: GridProps<T>;
    children: ReactNode;
}

function GridProvider<T extends { id: string | number }>({
    props,
    children,
}: GridProviderProps<T>) {

    const storeRef = useRef<StoreApi<GridStore<T>> | null>(null);

    if (!storeRef.current) {
        storeRef.current = createGridStore<T>();
    }

    useEffect(() => {

        const state = storeRef.current!.getState();

        state.setRows(props.rows);
        state.setColumns(props.columns);
        state.setLoading(props.loading ?? false);

    }, [props.rows, props.columns, props.loading]);

    return (
        <GridStoreContext.Provider value={storeRef.current}>
            {children}
        </GridStoreContext.Provider>
    );
}

export default GridProvider;

export function useGridStoreContext<
    T extends { id: string | number }
>() {

    const context = useContext(GridStoreContext);

    if (!context)
        throw new Error(
            "GridProvider is missing."
        );

    return context as StoreApi<GridStore<T>>;
}
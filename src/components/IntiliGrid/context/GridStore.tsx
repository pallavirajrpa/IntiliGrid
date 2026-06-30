import { createContext, useContext } from "react";
import type { GridColumn } from "../models/GridColumn";

export interface GridStore<T extends { id: string | number }> {
    rows: T[];
    columns: GridColumn<T>[];
    loading: boolean;
}

export const GridStoreContext = createContext<GridStore<any> | null>(null);

export function useGridStore<T extends { id: string | number }>() {
    const context = useContext(GridStoreContext);

    if (!context) {
        throw new Error(
            "useGridStore must be used inside GridStoreProvider."
        );
    }

    return context as GridStore<T>;
}
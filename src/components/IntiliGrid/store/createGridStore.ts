import { createStore } from "zustand/vanilla";
import type { GridColumn } from "../models/GridColumn";

export interface GridState<T extends { id: string | number }> {
    rows: T[];
    columns: GridColumn<T>[];
    loading: boolean;

    selectedRows: Set<T["id"]>;

    sortField?: keyof T;
    sortDirection: "asc" | "desc" | null;
}

export interface GridActions<T extends { id: string | number }> {
    setRows(rows: T[]): void;

    setColumns(columns: GridColumn<T>[]): void;

    setLoading(value: boolean): void;

    toggleRow(id: T["id"]): void;

    clearSelection(): void;

    setSorting(
        field: keyof T,
        direction: "asc" | "desc"
    ): void;
}

export type GridStore<T extends { id: string | number }> =
    GridState<T> &
    GridActions<T>;

export function createGridStore<T extends { id: string | number }>() {

    return createStore<GridStore<T>>((set) => ({

        rows: [],

        columns: [],

        loading: false,

        selectedRows: new Set(),

        sortField: undefined,

        sortDirection: null,

        setRows: (rows) =>
            set({
                rows,
            }),

        setColumns: (columns) =>
            set({
                columns,
            }),

        setLoading: (loading) =>
            set({
                loading,
            }),

        toggleRow: (id) =>
            set((state) => {

                const selected = new Set(state.selectedRows);

                if (selected.has(id))
                    selected.delete(id);
                else
                    selected.add(id);

                return {
                    selectedRows: selected,
                };

            }),

        clearSelection: () =>
            set({
                selectedRows: new Set(),
            }),

        setSorting: (
            field,
            direction
        ) =>
            set({
                sortField: field,
                sortDirection: direction,
            }),

    }));
}
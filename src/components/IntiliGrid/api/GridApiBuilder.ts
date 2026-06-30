import type { StoreApi } from "zustand";
import type { GridStore } from "../store/createGridStore";
import type { GridApi } from "./GridApi";

export function createGridApi<
    T extends { id: string | number }
>(
    store: StoreApi<GridStore<T>>
): GridApi<T> {

    return {

        refresh() {
            // placeholder for future re-render/event
        },

        getRows() {
            return store.getState().rows;
        },

        getSelectedRows() {
            const state = store.getState();

            return state.rows.filter(row =>
                state.selectedRows.has(row.id)
            );
        },

        selectRow(id) {
            store.getState().toggleRow(id);
        },

        deselectRow(id) {
            const state = store.getState();

            if (state.selectedRows.has(id)) {
                state.toggleRow(id);
            }
        },

        selectAll() {
            const state = store.getState();

            state.rows.forEach(row => {
                if (!state.selectedRows.has(row.id)) {
                    state.toggleRow(row.id);
                }
            });
        },

        clearSelection() {
            store.getState().clearSelection();
        },

        setLoading(value) {
            store.getState().setLoading(value);
        },

        sort(field, direction) {
            store.getState().setSorting(field, direction);
        },
    };
}
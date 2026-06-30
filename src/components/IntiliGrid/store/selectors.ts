import type { GridStore } from "./createGridStore";

export const selectRows = <T extends { id: string | number }>(
    state: GridStore<T>
) => state.rows;

export const selectColumns = <T extends { id: string | number }>(
    state: GridStore<T>
) => state.columns;

export const selectLoading = <T extends { id: string | number }>(
    state: GridStore<T>
) => state.loading;

export const selectSelectedRows = <
    T extends { id: string | number }
>(
    state: GridStore<T>
) => state.selectedRows;

export const selectSortField = <
    T extends { id: string | number }
>(
    state: GridStore<T>
) => state.sortField;

export const selectSortDirection = <
    T extends { id: string | number }
>(
    state: GridStore<T>
) => state.sortDirection;
export interface GridApi<T extends { id: string | number }> {
    refresh(): void;

    getRows(): T[];

    getSelectedRows(): T[];

    selectRow(id: T["id"]): void;

    deselectRow(id: T["id"]): void;

    selectAll(): void;

    clearSelection(): void;

    setLoading(value: boolean): void;

    sort(
        field: keyof T,
        direction: "asc" | "desc"
    ): void;
}
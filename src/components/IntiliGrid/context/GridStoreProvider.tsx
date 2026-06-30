import { useMemo } from "react";
import { GridStoreContext } from "./GridStore";
import type { GridProps } from "../models/GridProps";

interface Props<T extends { id: string | number }> {
    children: React.ReactNode;
    props: GridProps<T>;
}

function GridStoreProvider<T extends { id: string | number }>({
    children,
    props,
}: Props<T>) {
    const value = useMemo(
        () => ({
            rows: props.rows,
            columns: props.columns,
            loading: props.loading ?? false,
        }),
        [props.rows, props.columns, props.loading]
    );

    return (
        <GridStoreContext.Provider value={value}>
            {children}
        </GridStoreContext.Provider>
    );
}

export default GridStoreProvider;
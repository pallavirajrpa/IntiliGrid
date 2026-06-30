import { createContext, useContext } from "react";
import type { GridApi } from "./GridApi";

export const GridApiContext =
    createContext<GridApi<any> | null>(null);

export function useGridApi<
    T extends { id: string | number }
>() {
    const api = useContext(GridApiContext);

    if (!api) {
        throw new Error(
            "useGridApi must be used inside IntiliGrid."
        );
    }

    return api as GridApi<T>;
}
import { createContext } from "react";
import type { GridState } from "../models/GridState";

export interface GridContextValue {

    state: GridState;

}

export const GridContext =
createContext<GridContextValue | null>(null);
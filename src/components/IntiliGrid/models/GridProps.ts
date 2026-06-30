import type { GridColumn } from "./GridColumn"
import type { GridDensity } from "./GridTheme";
import type { GridEvents } from "./GridEvents";
import type { RefObject } from "react";
import type { GridApi } from "./GridApi";


export interface GridProps<T extends { id: string | number }>
  extends GridEvents<T> {

  apiRef?: RefObject<GridApi<T> | null>;

  rows: T[];

  columns: GridColumn<T>[];

  loading?: boolean;

  density?: GridDensity;

  rowHeight?: number;

  headerHeight?: number;

  className?: string;

  style?: React.CSSProperties;

}
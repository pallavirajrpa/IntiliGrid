import React from "react";

export interface GridColumn<T> {
  /**
   * Unique field name
   */
  field: keyof T;

  /**
   * Header caption
   */
  headerName: string;

  /**
   * Width in pixels
   */
  width?: number;

  /**
   * Minimum width
   */
  minWidth?: number;

  /**
   * Maximum width
   */
  maxWidth?: number;

  /**
   * Flex grow
   */
  flex?: number;

  /**
   * Alignment
   */
  align?: "left" | "center" | "right";

  /**
   * Header alignment
   */
  headerAlign?: "left" | "center" | "right";

  /**
   * Hidden
   */
  hidden?: boolean;

  /**
   * Sortable
   */
  sortable?: boolean;

  /**
   * Filterable
   */
  filterable?: boolean;

  /**
   * Editable
   */
  editable?: boolean;

  /**
   * Cell renderer
   */
  renderCell?: (params: {
    value: T[keyof T];
    row: T;
    rowIndex: number;
  }) => React.ReactNode;

  /**
   * Value formatter
   */
  valueFormatter?: (value: T[keyof T]) => string;
}
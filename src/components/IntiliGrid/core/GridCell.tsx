import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { GridColumn } from "../models/GridColumn";

interface GridCellProps<T> {
    column: GridColumn<T>;
    row: T;
    rowIndex: number;
}

function GridCell<T>({
    column,
    row,
    rowIndex,
}: GridCellProps<T>) {
    const value = row[column.field];

    return (
        <Box
            sx={{
                width: column.width ?? 180,
                minWidth: column.minWidth ?? 120,
                maxWidth: column.maxWidth,
                px: 2,
                py: 1,
                display: "flex",
                alignItems: "center",
                borderRight: 1,
                borderColor: "divider",
                overflow: "hidden",
            }}
        >
            <Typography noWrap>
                {column.renderCell
                    ? column.renderCell({
                          value,
                          row,
                          rowIndex,
                      })
                    : column.valueFormatter
                    ? column.valueFormatter(value)
                    : String(value ?? "")}
            </Typography>
        </Box>
    );
}

export default GridCell;
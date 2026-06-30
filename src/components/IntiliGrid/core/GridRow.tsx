import Box from "@mui/material/Box";
import GridCell from "./GridCell";

import { useGridColumns } from "../hooks";

interface GridRowProps<T extends { id: string | number }> {
    row: T;
    rowIndex: number;
}

function GridRow<
    T extends { id: string | number }
>({
    row,
    rowIndex,
}: GridRowProps<T>) {

    const columns = useGridColumns<T>();

    return (
        <Box
            sx={{
                display: "flex",
                minHeight: 44,
                borderBottom: 1,
                borderColor: "divider",
                cursor: "pointer",
                backgroundColor:
                    rowIndex % 2 === 0
                        ? "background.paper"
                        : "grey.50",
                "&:hover": {
                    backgroundColor: "action.hover",
                },
            }}
        >
            {columns
                .filter(column => !column.hidden)
                .map(column => (
                    <GridCell<T>
                        key={String(column.field)}
                        column={column}
                        row={row}
                        rowIndex={rowIndex}
                    />
                ))}
        </Box>
    );
}

export default GridRow;
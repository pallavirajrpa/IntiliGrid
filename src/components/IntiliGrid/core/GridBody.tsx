import Box from "@mui/material/Box";
import GridRow from "./GridRow";

import { useGridRows } from "../hooks";

function GridBody<
    T extends { id: string | number }
>() {

    const rows = useGridRows<T>();

    if (rows.length === 0) {
        return (
            <Box
                sx={{
                    p: 4,
                    textAlign: "center",
                }}
            >
                No Records Found
            </Box>
        );
    }

    return (
        <Box>
            {rows.map((row, index) => (
                <GridRow<T>
                    key={row.id}
                    row={row}
                    rowIndex={index}
                />
            ))}
        </Box>
    );
}

export default GridBody;
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { useGridStore } from "../store/useGridStore";
import { selectColumns } from "../store/selectors";

function GridHeader() {

    const columns = useGridStore(selectColumns);

    return (
        <Box
            sx={{
                display: "flex",
                backgroundColor: "grey.100",
                borderBottom: 1,
                borderColor: "divider",
                position: "sticky",
                top: 0,
                zIndex: 1,
            }}
        >
            {columns
                .filter(column => !column.hidden)
                .map(column => (
                    <Box
                        key={String(column.field)}
                        sx={{
                            width: column.width ?? 180,
                            minWidth: column.minWidth ?? 120,
                            maxWidth: column.maxWidth,
                            px: 2,
                            py: 1.5,
                            borderRight: 1,
                            borderColor: "divider",
                            fontWeight: 700,
                        }}
                    >
                        <Typography noWrap sx={{fontWeight: 700}}>
                            {column.headerName}
                        </Typography>
                    </Box>
                ))}
        </Box>
    );
}

export default GridHeader;
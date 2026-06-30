import Box from "@mui/material/Box";
import GridBody from "./GridBody";

function GridViewport() {
    return (
        <Box
            sx={{
                flex: 1,
                overflow: "auto",
                position: "relative",
            }}
        >
            <GridBody />
        </Box>
    );
}

export default GridViewport;
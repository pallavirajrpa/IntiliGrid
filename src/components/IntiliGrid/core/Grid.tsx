import Paper from "@mui/material/Paper";

import GridHeader from "./GridHeader";
import GridViewport from "./GridViewport";
import GridFooter from "../footer/GridFooter";

import GridProvider from "../store/GridProvider";

import type { GridProps } from "../models/GridProps";

function Grid<T extends { id: string | number }>(
    props: GridProps<T>
) {
    return (
        <GridProvider props={props}>

            <Paper
                elevation={0}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    height: 600,
                    overflow: "hidden",
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                }}
            >

                <GridHeader />

                <GridViewport />

                <GridFooter />

            </Paper>

        </GridProvider>
    );
}

export default Grid;
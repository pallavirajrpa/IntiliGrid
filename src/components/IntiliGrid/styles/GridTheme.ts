import { createTheme } from "@mui/material/styles";

export const IntiliGridTheme = createTheme({

    components: {

        MuiPaper: {

            styleOverrides: {

                root: {

                    borderRadius: 10

                }

            }

        }

    }

});
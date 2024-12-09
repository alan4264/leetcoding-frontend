import { createTheme } from "@mui/material/styles";

const muiTheme = createTheme({
    typography: {
        fontFamily: "Calibri",
        fontSize: 18
    },
    components: {
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    fontSize: "18px"
                }
            }
        }
    }
});

export default muiTheme;

import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { ThemeProvider } from "@mui/material/styles";
import { Outlet } from "react-router-dom";
import muiTheme from "src/../public/styles/muiTheme.js"


function LeftBar() {
    return (
        <AppProvider>
            <DashboardLayout>
                <ThemeProvider theme={muiTheme}>
                    <Outlet />
                </ThemeProvider>
            </DashboardLayout>
        </AppProvider>
    );
}

export default LeftBar;

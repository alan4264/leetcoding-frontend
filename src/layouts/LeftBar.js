import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { ThemeProvider } from "@mui/material/styles";
import { Outlet } from "react-router-dom";
import muiTheme from "src/../public/styles/muiTheme.js"
import ReviewIcon from "src/assets/icons/ReviewIcon.jsx";
import AddIcon from "src/assets/icons/AddIcon.jsx";
import { createTheme } from "@mui/material/styles";


const leftBarLinks = [
    {
        segment: "review",
        title: "Review",
        icon: <ReviewIcon></ReviewIcon>
    },
    {
        segment: "add",
        title: "Add",
        icon: <AddIcon></AddIcon>
    },
];

const theme = createTheme({
    colorSchemes: {
        light: {}
    }
});

function LeftBar() {
    return (
        <AppProvider
            navigation={leftBarLinks}
            theme={theme}
        >
            <DashboardLayout
                defaultSidebarCollapsed={true}
                sx={{
                    // Remove top bar.
                    "& div.MuiToolbar-gutters": {
                        display: "none"
                    },
                    "& > header": {
                        display: "none"
                    },
                    "& > div.MuiDrawer-docked:nth-of-type(2)": {
                        // Reduce left bar width.
                        width: "51px",
                        "& > div": {
                            width: "51px"
                        },
                        // Move the left bar buttons closer to the top.
                        "& > div > nav": {
                            paddingTop: "9px"
                        },
                        "& > div > nav > ul > li": {
                            // Move the buttons a little bit to the left.
                            paddingLeft: "0px",
                            "& > a": {
                                paddingLeft: "8px"
                            },
                            // Make the button's background color a square.
                            paddingRight: "0px",
                            "& > a > div:nth-of-type(1) > svg": {
                                marginLeft: "2px",
                                // Make the icon bigger.
                                width: "30px",
                                height: "30px"
                            }
                        }
                    }
                }}
            >
                <ThemeProvider theme={muiTheme}>
                    <Outlet />
                </ThemeProvider>
            </DashboardLayout>
        </AppProvider>
    );
}

export default LeftBar;

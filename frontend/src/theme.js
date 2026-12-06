import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#B5B9F0",
            contrastText: "#0B0909",
        },
        secondary: {
            main: "#408175",
            contrastText: "#FFFFFF",
        },
        background: {
            default: "#0B0909",
            paper: "#2E4540",
        },
        text: {
            primary: "#F5F5F5",
            secondary: "#D1D5DB",
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", Arial, sans-serif',
        h4: {
            fontWeight: 700,
        },
        h5: {
            fontWeight: 600,
        },
        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    padding: "10px 20px",
                    boxShadow: "none",
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                },
            },
        },
    },
});

export default theme;
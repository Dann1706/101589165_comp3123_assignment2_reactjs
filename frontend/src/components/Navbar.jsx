import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Avatar,
    Stack,
} from "@mui/material";
import GroupsIcon from "@mui/icons-material/Groups";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                bgcolor: "#2E4540",
                borderBottom: "1px solid #408175",
            }}
        >
            <Toolbar sx={{ gap: 2, py: 1 }}>
                <Stack
                    component={Link}
                    to="/employees"
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                    sx={{
                        color: "inherit",
                        textDecoration: "none",
                    }}
                >
                    <GroupsIcon
                        sx={{ color: "#B5B9F0", fontSize: 32 }}
                    />

                    <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ display: { xs: "none", sm: "block" } }}
                    >
                        Employee Management
                    </Typography>
                </Stack>

                <Box sx={{ flexGrow: 1 }} />

                <Avatar
                    sx={{
                        bgcolor: "#B5B9F0",
                        color: "#0B0909",
                        width: 36,
                        height: 36,
                    }}
                >
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                </Avatar>

                <Typography
                    sx={{ display: { xs: "none", sm: "block" } }}
                >
                    {user?.username || "User"}
                </Typography>

                <Button
                    color="primary"
                    variant="outlined"
                    startIcon={<LogoutIcon />}
                    onClick={handleLogout}
                >
                    Logout
                </Button>
            </Toolbar>
        </AppBar>
    );
}
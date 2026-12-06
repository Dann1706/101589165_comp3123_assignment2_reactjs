import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Alert,
    CircularProgress,
    Stack,
} from "@mui/material";
import GroupsIcon from "@mui/icons-material/Groups";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!identifier.trim() || !password) {
            setError("Please complete all fields.");
            return;
        }

        setLoading(true);

        try {
            const credentials = identifier.includes("@")
                ? { email: identifier.trim(), password }
                : { username: identifier.trim(), password };

            await login(credentials);
            navigate("/employees", { replace: true });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to log in. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 3,
            }}
        >
            <Paper
                elevation={8}
                sx={{
                    width: "100%",
                    maxWidth: 440,
                    p: { xs: 3, sm: 5 },
                }}
            >
                <Stack spacing={3}>
                    <Box textAlign="center">
                        <GroupsIcon
                            color="primary"
                            sx={{ fontSize: 56 }}
                        />

                        <Typography variant="h4">
                            Welcome back
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            Employee Management System
                        </Typography>
                    </Box>

                    {error && (
                        <Alert severity="error">{error}</Alert>
                    )}

                    <Stack
                        component="form"
                        spacing={2.5}
                        onSubmit={handleSubmit}
                    >
                        <TextField
                            label="Username or email"
                            value={identifier}
                            onChange={(e) =>
                                setIdentifier(e.target.value)
                            }
                            autoComplete="username"
                            required
                            fullWidth
                        />

                        <TextField
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            autoComplete="current-password"
                            required
                            fullWidth
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={loading}
                            fullWidth
                        >
                            {loading ? (
                                <CircularProgress
                                    size={24}
                                    color="inherit"
                                />
                            ) : (
                                "Sign in"
                            )}
                        </Button>
                    </Stack>

                    <Typography
                        textAlign="center"
                        color="text.secondary"
                    >
                        Don't have an account?{" "}
                        <Link
                            to="/signup"
                            style={{
                                color: "#B5B9F0",
                                fontWeight: 600,
                                textDecoration: "none",
                            }}
                        >
                            Sign up
                        </Link>
                    </Typography>
                </Stack>
            </Paper>
        </Box>
    );
}
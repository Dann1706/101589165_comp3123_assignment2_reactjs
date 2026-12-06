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
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setForm((previous) => ({
            ...previous,
            [event.target.name]: event.target.value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!form.username.trim() || !form.email.trim() || !form.password) {
            setError("Please complete all fields.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            await signup({
                username: form.username.trim(),
                email: form.email.trim(),
                password: form.password,
            });

            navigate("/login", {
                replace: true,
                state: { signupSuccess: true },
            });
        } catch (err) {
            const data = err.response?.data;

            setError(
                data?.errors?.map((item) => item.msg).join(". ") ||
                data?.message ||
                "Unable to create account. Please try again."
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
                        <PersonAddIcon
                            color="primary"
                            sx={{ fontSize: 56 }}
                        />

                        <Typography variant="h4">
                            Create account
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            Get started with employee management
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
                            label="Username"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            autoComplete="username"
                            required
                            fullWidth
                        />

                        <TextField
                            label="Email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                            fullWidth
                        />

                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            autoComplete="new-password"
                            helperText="At least 8 characters"
                            required
                            fullWidth
                        />

                        <TextField
                            label="Confirm password"
                            name="confirmPassword"
                            type="password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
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
                                "Create account"
                            )}
                        </Button>
                    </Stack>

                    <Typography
                        textAlign="center"
                        color="text.secondary"
                    >
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            style={{
                                color: "#B5B9F0",
                                fontWeight: 600,
                                textDecoration: "none",
                            }}
                        >
                            Sign in
                        </Link>
                    </Typography>
                </Stack>
            </Paper>
        </Box>
    );
}
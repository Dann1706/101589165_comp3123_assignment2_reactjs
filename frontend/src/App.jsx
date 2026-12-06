import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import { Typography, Container } from "@mui/material";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function Dashboard() {
    const { user, logout } = useAuth();

    return (
        <Container sx={{ py: 5 }}>
            <Typography variant="h4">
                Employee Dashboard
            </Typography>

            <Typography sx={{ my: 2 }}>
                Welcome, {user?.username || "User"}!
            </Typography>

            <button onClick={logout}>Logout</button>
        </Container>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/employees" replace />}
                    />

                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    <Route element={<ProtectedRoute />}>
                        <Route
                            path="/employees"
                            element={<Dashboard />}
                        />
                    </Route>

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}
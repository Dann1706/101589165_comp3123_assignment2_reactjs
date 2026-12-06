import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Container,
    Typography,
    Button,
    Alert,
    Stack,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import Navbar from "../components/Navbar";
import EmployeeForm from "../components/EmployeeForm";
import api from "../services/api";

export default function AddEmployee() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (formData) => {
        setLoading(true);
        setError("");

        try {
            await api.post("/emp/employees", formData);

            navigate("/employees", { replace: true });
        } catch (err) {
            const response = err.response?.data;

            setError(
                response?.errors?.map((item) => item.msg).join(", ") ||
                response?.message ||
                "Unable to create employee."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <Container maxWidth="md" sx={{ py: 5 }}>
                <Stack spacing={3}>
                    <Button
                        component={Link}
                        to="/employees"
                        startIcon={<ArrowBackIcon />}
                        sx={{ alignSelf: "flex-start" }}
                    >
                        Back to employees
                    </Button>

                    <div>
                        <Typography variant="h4" fontWeight={700}>
                            Add employee
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            Add a new member to your team.
                        </Typography>
                    </div>

                    {error && (
                        <Alert severity="error">
                            {error}
                        </Alert>
                    )}

                    <EmployeeForm
                        onSubmit={handleSubmit}
                        loading={loading}
                        submitLabel="Create employee"
                    />
                </Stack>
            </Container>
        </>
    );
}
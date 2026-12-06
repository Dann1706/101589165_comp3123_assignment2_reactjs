import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    Container,
    Typography,
    Button,
    Alert,
    Stack,
    Box,
    CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import Navbar from "../components/Navbar";
import EmployeeForm from "../components/EmployeeForm";
import api from "../services/api";

export default function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadEmployee = async () => {
            setLoading(true);
            setError("");
            setEmployee(null);

            try {
                const { data } = await api.get(
                    `/emp/employees/${id}`
                );

                setEmployee(data.employee);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load employee."
                );
            } finally {
                setLoading(false);
            }
        };

        loadEmployee();
    }, [id]);

    const handleSubmit = async (formData) => {
        setSaving(true);
        setError("");

        try {
            await api.put(
                `/emp/employees/${id}`,
                formData
            );

            navigate("/employees", { replace: true });
        } catch (err) {
            const response = err.response?.data;

            setError(
                response?.errors?.map((item) => item.msg).join(", ") ||
                response?.message ||
                "Unable to update employee."
            );
        } finally {
            setSaving(false);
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
                            Edit employee
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            Update employee information and profile picture.
                        </Typography>
                    </div>

                    {error && (
                        <Alert severity="error">
                            {error}
                        </Alert>
                    )}

                    {loading ? (
                        <Box textAlign="center" sx={{ py: 6 }}>
                            <CircularProgress />
                        </Box>
                    ) : employee ? (
                        <EmployeeForm
                            key={employee._id}
                            initialValues={employee}
                            onSubmit={handleSubmit}
                            loading={saving}
                            submitLabel="Save changes"
                        />
                    ) : null}
                </Stack>
            </Container>
        </>
    );
}
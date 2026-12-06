import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Container,
    Paper,
    Typography,
    Button,
    Alert,
    Stack,
    Box,
    Avatar,
    Divider,
    CircularProgress,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";

import Navbar from "../components/Navbar";
import api from "../services/api";

const serverUrl = import.meta.env.VITE_API_URL.replace(
    /\/api\/v1\/?$/,
    ""
);

export default function EmployeeDetails() {
    const { id } = useParams();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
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

    const details = employee
        ? [
            { label: "First name", value: employee.first_name },
            { label: "Last name", value: employee.last_name },
            { label: "Email address", value: employee.email },
            { label: "Position", value: employee.position },
            { label: "Department", value: employee.department },
            {
                label: "Annual salary",
                value: Number(employee.salary).toLocaleString(
                    "en-CA",
                    {
                        style: "currency",
                        currency: "CAD",
                    }
                ),
            },
            {
                label: "Date of joining",
                value: new Date(
                    employee.date_of_joining
                ).toLocaleDateString("en-CA", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                }),
            },
        ]
        : [];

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

                    <Typography variant="h4">
                        Employee details
                    </Typography>

                    {error && (
                        <Alert severity="error">{error}</Alert>
                    )}

                    {loading ? (
                        <Box textAlign="center" sx={{ py: 6 }}>
                            <CircularProgress />
                        </Box>
                    ) : employee ? (
                        <Paper sx={{ p: { xs: 3, md: 5 } }}>
                            <Stack spacing={4}>
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    alignItems="center"
                                    spacing={3}
                                >
                                    <Avatar
                                        src={
                                            employee.profile_picture
                                                ? employee.profile_picture.startsWith("http")
                                                    ? employee.profile_picture
                                                    : `${serverUrl}${employee.profile_picture}`
                                                : undefined
                                        }
                                        sx={{
                                            width: 120,
                                            height: 120,
                                            bgcolor: "#408175",
                                            fontSize: 40,
                                        }}
                                    >
                                        {employee.first_name?.[0]}
                                        {employee.last_name?.[0]}
                                    </Avatar>

                                    <Box sx={{ flexGrow: 1 }}>
                                        <Typography variant="h4">
                                            {employee.first_name}{" "}
                                            {employee.last_name}
                                        </Typography>

                                        <Typography color="primary">
                                            {employee.position}
                                        </Typography>

                                        <Typography color="text.secondary">
                                            {employee.department}
                                        </Typography>
                                    </Box>

                                    <Button
                                        component={Link}
                                        to={`/employees/${id}/edit`}
                                        variant="contained"
                                        startIcon={<EditIcon />}
                                    >
                                        Edit employee
                                    </Button>
                                </Stack>

                                <Divider />

                                <Typography variant="h6">
                                    Employee information
                                </Typography>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "1fr 1fr",
                                        },
                                        gap: 3,
                                    }}
                                >
                                    {details.map((detail) => (
                                        <Box key={detail.label}>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {detail.label}
                                            </Typography>

                                            <Typography
                                                fontWeight={600}
                                                sx={{ mt: 0.5 }}
                                            >
                                                {detail.value}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Stack>
                        </Paper>
                    ) : null}
                </Stack>
            </Container>
        </>
    );
}
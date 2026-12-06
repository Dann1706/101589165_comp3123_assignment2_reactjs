import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Container,
    Box,
    Paper,
    Typography,
    Stack,
    Button,
    TextField,
    Avatar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Tooltip,
    Alert,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";

import GroupsIcon from "@mui/icons-material/Groups";
import BusinessIcon from "@mui/icons-material/Business";
import WorkIcon from "@mui/icons-material/Work";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import Navbar from "../components/Navbar";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const serverUrl = import.meta.env.VITE_API_URL.replace(/\/api\/v1\/?$/, "");

export default function EmployeeList() {
    const { user } = useAuth();

    const [employees, setEmployees] = useState([]);
    const [allEmployees, setAllEmployees] = useState([]);
    const [department, setDepartment] = useState("");
    const [position, setPosition] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const loadEmployees = async () => {
        setLoading(true);
        setError("");

        try {
            const { data } = await api.get("/emp/employees");
            const list = Array.isArray(data) ? data : data.employees || [];

            setEmployees(list);
            setAllEmployees(list);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load employees."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleSearch = async (event) => {
        event.preventDefault();

        if (!department.trim() && !position.trim()) {
            await loadEmployees();
            return;
        }

        setLoading(true);
        setError("");

        try {
            const params = {};

            if (department.trim()) {
                params.department = department.trim();
            }

            if (position.trim()) {
                params.position = position.trim();
            }

            const { data } = await api.get(
                "/emp/employees/search",
                { params }
            );

            setEmployees(
                Array.isArray(data) ? data : data.employees || []
            );
        } catch (err) {
            setError(
                err.response?.data?.message || "Search failed."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setDepartment("");
        setPosition("");
        loadEmployees();
    };

    const handleDelete = async () => {
        setDeleting(true);
        setError("");
        setSuccess("");

        try {
            await api.delete("/emp/employees", {
                params: { eid: selectedEmployee._id },
            });

            setSuccess("Employee deleted successfully.");
            setSelectedEmployee(null);
            setDepartment("");
            setPosition("");
            await loadEmployees();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete employee."
            );
            setSelectedEmployee(null);
        } finally {
            setDeleting(false);
        }
    };

    const stats = [
        {
            label: "Total employees",
            value: allEmployees.length,
            icon: <GroupsIcon />,
        },
        {
            label: "Departments",
            value: new Set(allEmployees.map((e) => e.department)).size,
            icon: <BusinessIcon />,
        },
        {
            label: "Positions",
            value: new Set(allEmployees.map((e) => e.position)).size,
            icon: <WorkIcon />,
        },
    ];

    return (
        <>
            <Navbar />

            <Container maxWidth="xl" sx={{ py: 5 }}>
                <Typography variant="h4">
                    Employee Dashboard
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>
                    Welcome back, {user?.username || "User"}!
                    Manage your team, all in one place.
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(3, 1fr)",
                        },
                        gap: 3,
                        mb: 5,
                    }}
                >
                    {stats.map((stat) => (
                        <Paper key={stat.label} sx={{ p: 3 }}>
                            <Stack direction="row" alignItems="center" spacing={2}>
                                <Avatar
                                    sx={{
                                        bgcolor: "#408175",
                                        color: "#B5B9F0",
                                        width: 48,
                                        height: 48,
                                    }}
                                >
                                    {stat.icon}
                                </Avatar>

                                <Box>
                                    <Typography color="text.secondary">
                                        {stat.label}
                                    </Typography>

                                    <Typography variant="h4">
                                        {stat.value}
                                    </Typography>
                                </Box>
                            </Stack>
                        </Paper>
                    ))}
                </Box>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "stretch", sm: "center" }}
                    spacing={2}
                    sx={{ mb: 3 }}
                >
                    <Typography variant="h5">
                        Your employees
                    </Typography>

                    <Button
                        component={Link}
                        to="/employees/add"
                        variant="contained"
                        startIcon={<AddIcon />}
                    >
                        Add employee
                    </Button>
                </Stack>

                <Paper sx={{ p: 3, mb: 3 }}>
                    <Stack
                        component="form"
                        onSubmit={handleSearch}
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                    >
                        <TextField
                            label="Search department"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            size="small"
                            fullWidth
                        />

                        <TextField
                            label="Search position"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            size="small"
                            fullWidth
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={<SearchIcon />}
                            disabled={loading}
                        >
                            Search
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={handleClear}
                            disabled={loading}
                        >
                            Clear
                        </Button>
                    </Stack>
                </Paper>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert
                        severity="success"
                        onClose={() => setSuccess("")}
                        sx={{ mb: 3 }}
                    >
                        {success}
                    </Alert>
                )}

                {loading ? (
                    <Box textAlign="center" sx={{ py: 6 }}>
                        <CircularProgress />
                    </Box>
                ) : employees.length === 0 ? (
                    <Paper sx={{ p: 6, textAlign: "center" }}>
                        <GroupsIcon color="primary" sx={{ fontSize: 56 }} />

                        <Typography variant="h6" sx={{ mt: 2 }}>
                            No employees found
                        </Typography>

                        <Typography color="text.secondary">
                            Add an employee or try different search filters.
                        </Typography>
                    </Paper>
                ) : (
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 750 }}>
                            <TableHead>
                                <TableRow sx={{ bgcolor: "#243A35" }}>
                                    <TableCell>Employee</TableCell>
                                    <TableCell>Position</TableCell>
                                    <TableCell>Department</TableCell>
                                    <TableCell>Salary</TableCell>
                                    <TableCell align="center">
                                        Actions
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {employees.map((employee) => (
                                    <TableRow key={employee._id} hover>
                                        <TableCell>
                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                spacing={2}
                                            >
                                                <Avatar
                                                    src={
                                                        employee.profile_picture
                                                            ? employee.profile_picture.startsWith("http")
                                                                ? employee.profile_picture
                                                                : `${serverUrl}${employee.profile_picture}`
                                                            : undefined
                                                    }
                                                    sx={{ bgcolor: "#408175" }}
                                                >
                                                    {employee.first_name?.[0]}
                                                    {employee.last_name?.[0]}
                                                </Avatar>

                                                <Box>
                                                    <Typography fontWeight={600}>
                                                        {employee.first_name}{" "}
                                                        {employee.last_name}
                                                    </Typography>

                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        {employee.email}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </TableCell>

                                        <TableCell>
                                            {employee.position}
                                        </TableCell>

                                        <TableCell>
                                            {employee.department}
                                        </TableCell>

                                        <TableCell>
                                            {Number(employee.salary).toLocaleString(
                                                "en-CA",
                                                {
                                                    style: "currency",
                                                    currency: "CAD",
                                                }
                                            )}
                                        </TableCell>

                                        <TableCell align="center">
                                            <Tooltip title="View employee">
                                                <IconButton
                                                    component={Link}
                                                    to={`/employees/${employee._id}`}
                                                    color="primary"
                                                    aria-label="View employee"
                                                >
                                                    <VisibilityIcon />
                                                </IconButton>
                                            </Tooltip>

                                            <Tooltip title="Edit employee">
                                                <IconButton
                                                    component={Link}
                                                    to={`/employees/${employee._id}/edit`}
                                                    color="primary"
                                                    aria-label="Edit employee"
                                                >
                                                    <EditIcon />
                                                </IconButton>
                                            </Tooltip>

                                            <Tooltip title="Delete employee">
                                                <IconButton
                                                    color="error"
                                                    aria-label="Delete employee"
                                                    onClick={() =>
                                                        setSelectedEmployee(employee)
                                                    }
                                                >
                                                    <DeleteIcon />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Container>

            <Dialog
                open={Boolean(selectedEmployee)}
                onClose={() => {
                    if (!deleting) setSelectedEmployee(null);
                }}
            >
                <DialogTitle>Delete employee?</DialogTitle>

                <DialogContent>
                    Are you sure you want to delete{" "}
                    {selectedEmployee?.first_name}{" "}
                    {selectedEmployee?.last_name}?
                    This action cannot be undone.
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setSelectedEmployee(null)}
                        disabled={deleting}
                    >
                        Cancel
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleDelete}
                        disabled={deleting}
                    >
                        {deleting ? "Deleting..." : "Delete"}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
import { useEffect, useState } from "react";
import {
    Paper,
    Box,
    Stack,
    TextField,
    Button,
    Avatar,
    Typography,
    Alert,
    CircularProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Link } from "react-router-dom";

const emptyEmployee = {
    first_name: "",
    last_name: "",
    email: "",
    position: "",
    salary: "",
    date_of_joining: "",
    department: "",
};

export default function EmployeeForm({
    initialValues,
    onSubmit,
    loading = false,
    submitLabel = "Save employee",
}) {
    const [values, setValues] = useState({
        ...emptyEmployee,
        ...initialValues,
        date_of_joining:
            initialValues?.date_of_joining?.slice(0, 10) || "",
    });

    const [picture, setPicture] = useState(null);
    const [preview, setPreview] = useState("");
    const [error, setError] = useState("");

    const serverUrl = import.meta.env.VITE_API_URL.replace(
        /\/api\/v1\/?$/,
        ""
    );

    const existingPicture = initialValues?.profile_picture;

    useEffect(() => {
        if (!picture) return;

        const url = URL.createObjectURL(picture);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [picture]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setValues((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handlePicture = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        setError("");

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Only JPEG, PNG and WebP images are allowed.");
            event.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError("Profile picture must not exceed 2 MB.");
            event.target.value = "";
            return;
        }

        setPicture(file);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        const fields = Object.keys(emptyEmployee);

        if (fields.some((field) => !String(values[field] ?? "").trim())) {
            setError("Please complete all required fields.");
            return;
        }

        if (
            !Number.isFinite(Number(values.salary)) ||
            Number(values.salary) < 0
        ) {
            setError("Salary must be a valid non-negative number.");
            return;
        }

        const formData = new FormData();

        fields.forEach((field) => {
            formData.append(field, String(values[field]).trim());
        });

        if (picture) {
            formData.append("profile_picture", picture);
        }

        await onSubmit(formData);
    };

    const fields = [
        { name: "first_name", label: "First name" },
        { name: "last_name", label: "Last name" },
        { name: "email", label: "Email address", type: "email" },
        { name: "position", label: "Position" },
        { name: "department", label: "Department" },
        { name: "salary", label: "Annual salary (CAD)", type: "number" },
        { name: "date_of_joining", label: "Date of joining", type: "date" },
    ];

    return (
        <Paper
            component="form"
            onSubmit={handleSubmit}
            sx={{ p: { xs: 3, md: 5 } }}
        >
            <Stack spacing={3}>
                {error && <Alert severity="error">{error}</Alert>}

                <Stack alignItems="center" spacing={2} sx={{ mb: 2 }}>
                    <Avatar
                        src={
                            preview ||
                            (existingPicture
                                ? existingPicture.startsWith("http")
                                    ? existingPicture
                                    : `${serverUrl}${existingPicture}`
                                : undefined)
                        }
                        sx={{
                            width: 110,
                            height: 110,
                            bgcolor: "#408175",
                            fontSize: 36,
                        }}
                    >
                        {values.first_name?.[0]}
                        {values.last_name?.[0]}
                    </Avatar>

                    <Button
                        component="label"
                        variant="outlined"
                        startIcon={<CloudUploadIcon />}
                        disabled={loading}
                    >
                        Upload profile picture

                        <input
                            hidden
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handlePicture}
                        />
                    </Button>

                    <Typography variant="caption" color="text.secondary">
                        JPEG, PNG or WebP — maximum 2 MB
                    </Typography>
                </Stack>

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
                    {fields.map((field) => (
                        <TextField
                            key={field.name}
                            name={field.name}
                            label={field.label}
                            type={field.type || "text"}
                            value={values[field.name]}
                            onChange={handleChange}
                            required
                            fullWidth
                            disabled={loading}
                            slotProps={{
                                inputLabel: field.type === "date"
                                    ? { shrink: true }
                                    : undefined,
                                htmlInput: field.type === "number"
                                    ? { min: 0, step: "0.01" }
                                    : undefined,
                            }}
                        />
                    ))}
                </Box>

                <Stack
                    direction="row"
                    justifyContent="flex-end"
                    spacing={2}
                    sx={{ pt: 2 }}
                >
                    <Button
                        component={Link}
                        to="/employees"
                        variant="outlined"
                        disabled={loading}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? (
                            <CircularProgress size={24} color="inherit" />
                        ) : (
                            submitLabel
                        )}
                    </Button>
                </Stack>
            </Stack>
        </Paper>
    );
}
import { Link } from "react-router-dom";
import { Container, Typography, Button, Stack } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
export default function NotFound() {
    return (
        <Container maxWidth="sm">
            <Stack
                spacing={3}
                alignItems="center"
                justifyContent="center"
                sx={{ minHeight: "100vh", textAlign: "center" }}
            >
                <ErrorOutlineIcon
                    color="primary"
                    sx={{ fontSize: 80 }}
                />

                <Typography variant="h1" fontWeight={700}>
                    404
                </Typography>

                <Typography variant="h4">
                    Page not found
                </Typography>

                <Typography color="text.secondary">
                    The page you are looking for does not exist.
                </Typography>

                <Button
                    component={Link}
                    to="/"
                    variant="contained"
                >
                    Back to home
                </Button>
            </Stack>
        </Container>
    );
}
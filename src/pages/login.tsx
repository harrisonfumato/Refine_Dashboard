import { useState } from "react";
import { useLogin } from "@refinedev/core";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

type LoginValues = { email: string; password: string };

export const Login: React.FC = () => {
  const { mutate: login, isLoading } = useLogin<LoginValues>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    login(
      { email, password },
      {
        onSuccess: (data: any) => {
          if (data && data.success === false) {
            setError(data.error?.message ?? "Invalid email or password");
          }
        },
        onError: () => setError("Login failed. Try again."),
      }
    );
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "background.default",
      }}
    >
      <Card sx={{ width: 380, maxWidth: "92vw" }}>
        <CardContent>
          <form onSubmit={onSubmit}>
            <Stack spacing={2}>
              <Typography variant="h5" fontWeight={600}>
                PicSell Admin
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Sign in with your administrator account.
              </Typography>
              {error && <Alert severity="error">{error}</Alert>}
              <TextField
                label="Email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
              />
              <TextField
                label="Password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
              />
              <Button type="submit" variant="contained" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  TextField,
  Button,
  Container,
  Typography,
  CircularProgress,
  Alert,
  Box
} from "@mui/material";

function App() {
  const { control, handleSubmit, formState: { errors } } = useForm();

  const [loading, setLoading] = useState(false);
  const [authStatus, setAuthStatus] = useState(null);

  const onSubmit = (data) => {
    setLoading(true);
    setAuthStatus(null);

    setTimeout(() => {
      if (data.email === "admin@gmail.com" && data.password === "123456") {
        setAuthStatus("success");
      } else {
        setAuthStatus("error");
      }
      setLoading(false);
    }, 2000);
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5} p={3} boxShadow={3} borderRadius={2}>
        <Typography variant="h5" align="center">
          Login Form
        </Typography>

        {authStatus === "success" && (
          <Alert severity="success">Login Successful!</Alert>
        )}
        {authStatus === "error" && (
          <Alert severity="error">Invalid Credentials</Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>

          <Controller
            name="email"
            control={control}
            defaultValue=""
            rules={{
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email"
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email"
                fullWidth
                margin="normal"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            defaultValue=""
            rules={{
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters"
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                error={!!errors.password}
                helperText={errors.password?.message}
              />
            )}
          />

          <Box mt={2}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Login"}
            </Button>
          </Box>

        </form>
      </Box>
    </Container>
  );
}

export default App;
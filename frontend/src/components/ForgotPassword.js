import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { TextField, Button, Box, Typography, Container } from "@mui/material";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError("");
    setSuccess("");
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/forgot-password", {
        email,
      });
      const { status, message } = response.data;

      if (status === "User Not Exists!!") {
        setError("User with this email does not exist.");
      } else {
        setSuccess("Password reset link sent to your email.");
        setTimeout(() => navigate("/login"), 5000); // Redirect after 5 seconds
      }
    } catch (err) {
      setError("An error occurred while processing your request. Please try again.");
    }
  };

  return (
    <div style={{ backgroundColor: "black", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Container component="main" maxWidth="xs">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: 3,
            borderRadius: 2,
            boxShadow: 3,
            backgroundColor: "#ffffff",
            mt: 10,
          }}
        >
          <Typography variant="h4" align="center" sx={{ fontWeight: "bold", mb: 2 }}>
            Forgot Password
          </Typography>
          {error && (
            <Typography color="error" sx={{ marginBottom: 2 }}>
              {error}
            </Typography>
          )}
          {success && (
            <Typography color="primary" sx={{ marginBottom: 2 }}>
              {success}
            </Typography>
          )}
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ borderRadius: 2 }}
          />
          <Button
            variant="contained"
            fullWidth
            onClick={handleSubmit}
            sx={{
              mt: 2,
              backgroundColor: "#FF4B2B",
              "&:hover": {
                backgroundColor: "#303f9f",
              },
            }}
          >
            Send Reset Link
          </Button>
        </Box>
      </Container>
    </div>
  );
};

export default ForgotPassword;

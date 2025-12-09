import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { TextField, Button, Box, Typography, Container } from "@mui/material";

const Login = () => {
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://localhost:3003/user/login", {
        email,
        password,
      });

      const { role, message } = response.data;
      localStorage.setItem('userSession', JSON.stringify(response.data)); // Store session data

      if (role === "admin") {
        navigate("/Admin");
      } else if (role === "customer") {
        navigate("/Home");
      }
    } catch (err) {
      setError("An error occurred while logging in.");
    }
  };

  return (
    <div style={{
      minHeight: "100vh", 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      backgroundImage: "url(/images/abstract.jpg)", 
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}>
      <Container component="main" maxWidth="xs">
        <Box
          sx={{
            background: "rgba(255, 255, 255, 0.13)",
            borderRadius: 16,
            boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
            backdropFilter: "blur(3.1px)",
            WebkitBackdropFilter: "blur(3.1px)",
            border: "1px solid rgba(255, 255, 255, 0.27)",
            padding: 3,
          }}
        >
          <Typography variant="h4" align="center" sx={{ fontWeight: "bold", mb: 2 }}>
            Welcome Back!
          </Typography>
          {error && (
            <Typography color="error" sx={{ marginBottom: 2 }}>
              {error}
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
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ borderRadius: 2 }}
          />
          <Typography align="center" sx={{ mt: 2 }}>
            Forgot Password!{" "}
            <Link
              to="/ForgotPassword"
              style={{
                textDecoration: "none",
                color: "#3f51b5",
                fontWeight: "bold",
              }}
            >
              Click here
            </Link>
          </Typography>
          <Button
            variant="contained"
            fullWidth
            onClick={handleLogin}
            sx={{
              mt: 2,
              backgroundColor: "#FF4B2B",
              "&:hover": {
                backgroundColor: "#303f9f",
              },
            }}
          >
            Login
          </Button>
          <Typography align="center" sx={{ mt: 2 }}>
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                textDecoration: "none",
                color: "#3f51b5",
                fontWeight: "bold",
              }}
            >
              Register here
            </Link>
          </Typography>
        </Box>
      </Container>
    </div>
  );
};

export default Login;
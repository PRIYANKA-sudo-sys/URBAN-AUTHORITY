import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { TextField, Button, Box, Typography, Container } from "@mui/material";
import "../css/Login.css";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

const Login = ({ setIsLoggedIn, setUserType }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.status === "ok") {
        // Store values in localStorage
        localStorage.setItem("token", data.data);
        localStorage.setItem("userType", data.userType);
        localStorage.setItem("loggedIn", true);

        // Update state to trigger re-render in App.js
        // setIsLoggedIn(false);
        // setUserType(data.userType);

        // Navigate based on user type
        // navigate(data.userType === "Admin" ? "/adminHome" : "/userDetails");
        // navigate(data.userType === "Police" ? "/police" : "/userDetails");
        // navigate(data.userType === "Municipal" ? "/municipal" : "/userDetails");

        navigate(
          data.userType === "Admin" 
          ? "/adminHome"
          :data.userType === "Municipal" 
          ? "/municipal"
          :data.userType === "Police" 
          ? "/Police"
          :"/userDetails"

        );
      } else {
        setError("Invalid login credentials. Please try again.");
      }
    } catch (err) {
      setError("An error occurred while logging in. Please try again.");
      console.error("Error during login:", err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: "url(/images/wave.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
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
          <form onSubmit={handleLogin}>
            <TextField
              label="Email"
              variant="outlined"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ borderRadius: 2 }}
              required
            />
            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ borderRadius: 2 }}
              required
               InputProps={{
                endAdornment: (
                <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                >
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
                </InputAdornment>
        ),
      }}
    />
            <Typography align="center" sx={{ mt: 2 }}>
              Forgot Password?{" "}
              <Link
                to="/forgot"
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
              type="submit"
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
          </form>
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
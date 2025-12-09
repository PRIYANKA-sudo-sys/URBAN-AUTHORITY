// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { TextField, Button, Box, Typography, Container } from "@mui/material";

// const ConfirmPassword = () => {
//   const [email, setEmail] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [cpassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async () => {
//     if (!email) {
//       setError("Email is required.");
//       return;
//     }
  
//     if (newPassword !== cpassword) {
//       setError("New password and confirm password do not match.");
//       return;
//     }
  
//     try {
//       const response = await axios.post("http://localhost:5000/update-password", {
//         email,
//         newPassword,
//         cpassword,
//       });
  
//       const { message } = response.data;
//       setSuccess(message);
//       setError("");
  
//       // Optionally navigate to login or another page
//       setTimeout(() => navigate("/Login"), 2000);
//     } catch (err) {
//       setError(err.response?.data?.message || "An error occurred while updating the password.");
//     }
//   };
  

//   return (
//     <div
//       style={{
//         backgroundColor: "black",
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Container component="main" maxWidth="xs">
//         <Box
//           sx={{
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "center",
//             padding: 3,
//             borderRadius: 2,
//             boxShadow: 3,
//             backgroundColor: "#ffffff",
//             mt: 10,
//           }}
//         >
//           <Typography
//             variant="h4"
//             align="center"
//             sx={{ fontWeight: "bold", mb: 2 }}
//           >
//             Update Password
//           </Typography>
//           {error && (
//             <Typography color="error" sx={{ marginBottom: 2 }}>
//               {error}
//             </Typography>
//           )}
//           {success && (
//             <Typography color="primary" sx={{ marginBottom: 2 }}>
//               {success}
//             </Typography>
//           )}
//           <TextField
//             label="Email"
//             type="email"
//             variant="outlined"
//             fullWidth
//             margin="normal"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <TextField
//             label="New Password"
//             type="password"
//             variant="outlined"
//             fullWidth
//             margin="normal"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//           />
//           <TextField
//             label="Confirm Password"
//             type="password"
//             variant="outlined"
//             fullWidth
//             margin="normal"
//             value={cpassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//           />

//           <Button
//             variant="contained"
//             fullWidth
//             onClick={handleSubmit}
//             sx={{
//               mt: 2,
//               backgroundColor: "#FF4B2B",
//               "&:hover": {
//                 backgroundColor: "#303f9f",
//               },
//             }}
//           >
//             Update Password
//           </Button>
//         </Box>
//       </Container>
//     </div>
//   );
// };

// export default ConfirmPassword;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { TextField, Button, Box, Typography, Container, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const ConfirmPassword = () => {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [cpassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email) {
      setError("Email is required.");
      return;
    }

    if (newPassword !== cpassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/update-password", {
        email,
        newPassword,
        cpassword,
      });

      const { message } = response.data;
      setSuccess(message);
      setError("");

      // Optionally navigate to login or another page
      setTimeout(() => navigate("/Login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred while updating the password.");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "black",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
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
          <Typography
            variant="h4"
            align="center"
            sx={{ fontWeight: "bold", mb: 2 }}
          >
            Update Password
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
            type="email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="New Password"
            type={showNewPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            margin="normal"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowNewPassword(!showNewPassword)}>
                    {showNewPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            margin="normal"
            value={cpassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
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
            Update Password
          </Button>
        </Box>
      </Container>
    </div>
  );
};

export default ConfirmPassword;
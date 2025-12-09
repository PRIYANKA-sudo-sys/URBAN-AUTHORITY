// import React, {useState} from "react";
// import { TextField,Button,Typography,Box } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const RegistrationPage = () => {
//     const [formData , setFormData] = useState({
     
//         email:'',
//         mobileno:'',
//         password:'',
//     });
//     const [message, setMessage] = useState('');
    
//     const navigate = useNavigate();

//     const handleChange = (e) => { 
//         const { name,value } =e.target;
//         setFormData((prevState) => ({
//             ...prevState,
//             [name]: value,
//         }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try{
//             const response = await axios.post('http://localhost:3003/user/register', formData);
//             setMessage(response.data.message);
//             setTimeout(() => navigate('/'), 1500);
//         } catch (error) {
//             if(error.response && error.response.data.message){
//                 setMessage(error.response.data.message);
//         } else {
//             setMessage('An error occurred during registration.');
//         }
//     }
// };

// return (
//     <Box sx={{ maxWidth: 400, margin: '0 auto', mt:5,padding:2, borderRadius: 2, boxShadow:2}}>
//         <Typography variant ="h4" gutterBottom align="center">Registration</Typography>
//         <form onSubmit={handleSubmit}>
//             <TextField label="email"
//                         name="email"
//                         type="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         fullWidth
//                         margin="normal"
//                         required/>
//             <TextField label="Mobile Number"
//                         name="mobileno"
//                         type="tel"
//                         value={formData.mobileno}
//                         onChange={handleChange}
//                         fullWidth
//                         margin="normal"
//                         required/>
//             <TextField label="Password"
//                         name="password"
//                         type="password"
//                         value={formData.password}
//                         onChange={handleChange}
//                         fullWidth
//                         margin="normal"
//                         required/>
//             <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt:2}}>
//                  Register
//             </Button>          
//         </form>
//         {message && (
//             <Typography color="error" sx={{ mt: 2 }}>
//                 {message}
//             </Typography>
//         )}
//     </Box>
    
// );
// };

// export default RegistrationPage;


// import React, { useState } from "react";
// import { TextField, Button, Typography, Box, Container } from "@mui/material";
// import axios from "axios";
// import { useNavigate, Link} from "react-router-dom";

// const RegistrationPage = () => {
//   const [formData, setFormData] = useState({
//     name :"",
//     email: "",
//     mobileno: "",
//     password: "",
//     confirmpassword:""

//   });
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post("http://localhost:3003/user/register", formData);
//       setMessage(response.data.message);
//       setTimeout(() => navigate("/"), 1500); // Redirect after success
//     } catch (error) {
//       if (error.response && error.response.data.message) {
//         setMessage(error.response.data.message);
//       } else {
//         setMessage("An error occurred during registration.");
//       }
//     }
//   };

//   return (
//  // <Container maxWidth="xs" sx={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#121212" }}>
//   <div style={{ backgroundColor: "black", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
//        <Container component="main" maxWidth="xs">
//       <Box
//         sx={{
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           padding: 4,
//           backgroundColor: "#ffffff", // Dark background for the form
//           borderRadius: 2,
//           boxShadow: 3,
//           width: "100%",
//           color: "white",
      
//         }}
//       >
//         <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: "bold", color: "#000000" }}>
//           Register
//         </Typography>
//         <form onSubmit={handleSubmit} style={{ width: "100%" }}>

//         <TextField
//             label="Name"
//             name="name"
//             type="text"
//             value={formData.name}
//             onChange={handleChange}
//             fullWidth
//             margin="normal"
//             required
//             sx={{
//               input: { color: "000000" },
//               label: { color: "#000000" },
//               "& .MuiOutlinedInput-root": {
//                 "& fieldset": {
//                   borderColor: "#000000",
//                 },
//                 "&:hover fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//                 "&.Mui-focused fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//               },
//             }}
//           />
//           <TextField
//             label="Email"
//             name="email"
//             type="email"
//             value={formData.email}
//             onChange={handleChange}
//             fullWidth
//             margin="normal"
//             required
//             sx={{
//               input: { color: "000000" },
//               label: { color: "#000000" },
//               "& .MuiOutlinedInput-root": {
//                 "& fieldset": {
//                   borderColor: "#000000",
//                 },
//                 "&:hover fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//                 "&.Mui-focused fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//               },
//             }}
//           />
//           <TextField
//             label="Mobile Number"
//             name="mobileno"
//             type="tel"
//             value={formData.mobileno}
//             onChange={handleChange}
//             fullWidth
//             margin="normal"
//             required
//             sx={{
//               input: { color: "000000" },
//               label: { color: "#000000" },
//               "& .MuiOutlinedInput-root": {
//                 "& fieldset": {
//                   borderColor: "#000000",
//                 },
//                 "&:hover fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//                 "&.Mui-focused fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//               },
//             }}
//           />
//           <TextField
//             label="Password"
//             name="password"
//             type="password"
//             value={formData.password}
//             onChange={handleChange}
//             fullWidth
//             margin="normal"
//             required
//             sx={{
//               input: { color: "000000" },
//               label: { color: "#000000" },
//               "& .MuiOutlinedInput-root": {
//                 "& fieldset": {
//                   borderColor: "#000000",
//                 },
//                 "&:hover fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//                 "&.Mui-focused fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//               },
//             }}
//           />
//             <TextField
//             label="Confirm Password"
//             name="confirmpassword"
//             type="password"
//             value={formData.confirmpassword}
//             onChange={handleChange}
//             fullWidth
//             margin="normal"
//             required
//             sx={{
//               input: { color: "000000" },
//               label: { color: "#000000" },
//               "& .MuiOutlinedInput-root": {
//                 "& fieldset": {
//                   borderColor: "#000000",
//                 },
//                 "&:hover fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//                 "&.Mui-focused fieldset": {
//                   borderColor: "#3f51b5",
//                 },
//               },
//             }}
//           />
//           <Button
//             type="submit"
//             variant="contained"
//             color="primary"
//             fullWidth
//             sx={{
//               mt: 2,
//               backgroundColor: "#FF4B2B",
//               "&:hover": {
//                 backgroundColor: "#303f9f",
//               },
//             }}
//           >
//             Register
//           </Button>
         
//           <Typography align="center" sx={{ mt: 2 }} style={{color:"red"}}>
//           Already have an account?{" "}
//           <Link
//             to="/login"
//             style={{
//               textDecoration: "none",
//               color: "#3f51b5",
//               fontWeight: "bold",
//             }}
//           >
//             Login here
//           </Link>
//            </Typography>
//         </form>
//         {message && (
//           <Typography color="error" sx={{ mt: 2, textAlign: "center" }}>
//             {message}
//           </Typography>
//         )}
//       </Box>
//    </Container>
//    </div>
//   );
// };

// export default RegistrationPage;

import React, { useState } from "react";
import { TextField, Button, Typography, Box, Container } from "@mui/material";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileno: "",
    password: "",
    confirmpassword: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const response = await axios.post("http://localhost:3003/user/register", formData);
  //     setMessage(response.data.message);
  //     setTimeout(() => navigate("/"), 1500); // Redirect after success
  //   } catch (error) {
  //     if (error.response && error.response.data.message) {
  //       setMessage(error.response.data.message);
  //     } else {
  //       setMessage("An error occurred during registration.");
  //     }
  //   }
  // };


  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (formData.password !== formData.confirmpassword) {
      setMessage("Passwords do not match!");
      return;
    }
  
    try {
      const response = await axios.post("http://localhost:3003/user/register", formData);
      setMessage(response.data.message);
      setTimeout(() => navigate("/"), 1500); // Redirect after success
    } catch (error) {
      if (error.response && error.response.data.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("An error occurred during registration.");
      }
    }
  };
  
  return (
    <div
      style={{
        // background: "linear-gradient(135deg,rgb(255, 255, 255), #302b63,rgb(232, 3, 3))",
        // minHeight: "100vh",
        // display: "flex",
        // justifyContent: "center",
        // alignItems: "center",

        minHeight: "100vh", 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        backgroundImage: "url(/images/abstract.jpg)", 
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <Container component="main" maxWidth="xs">
        <Box
          sx={{
            // display: "flex",
            // flexDirection: "column",
            // alignItems: "center",
            // padding: 4,
            // backgroundColor: "rgba(0, 0, 0, 0.75)",
            // borderRadius: 4,
            // boxShadow: "0px 4px 30px rgba(0, 0, 0, 0.5)",
            // backdropFilter: "blur(10px)",
            // color: "white",

            background: "rgba(255, 255, 255, 0.13)",
            borderRadius: 16,
            boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
            backdropFilter: "blur(3.1px)",
            WebkitBackdropFilter: "blur(3.1px)",
            border: "1px solid rgba(255, 255, 255, 0.27)",
            padding: 3,
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            align="center"
            sx={{
              fontWeight: "bold",
              color: "black",
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.6)",
            }}
          >
            Register
          </Typography>
          <form onSubmit={handleSubmit} style={{ width: "100%" }}>
            <TextField
              label="Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              sx={{
                "& .MuiInputBase-root": {
                  color: "black",
                },
                "& .MuiFormLabel-root": {
                  color: "black",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#555",
                  },
                  "&:hover fieldset": {
                    borderColor: "#3f51b5",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#3f51b5",
                  },
                },
              }}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              sx={{
                "& .MuiInputBase-root": {
                  color: "#fff",
                },
                "& .MuiFormLabel-root": {
                  color: "black",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#555",
                  },
                  "&:hover fieldset": {
                    borderColor: "#3f51b5",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#3f51b5",
                  },
                },
              }}
            />
            <TextField
              label="Mobile Number"
              name="mobileno"
              type="tel"
              value={formData.mobileno}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              sx={{
                "& .MuiInputBase-root": {
                  color: "#fff",
                },
                "& .MuiFormLabel-root": {
                  color: "black",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#555",
                  },
                  "&:hover fieldset": {
                    borderColor: "#3f51b5",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#3f51b5",
                  },
                },
              }}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              sx={{
                "& .MuiInputBase-root": {
                  color: "#fff",
                },
                "& .MuiFormLabel-root": {
                  color: "black",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#555",
                  },
                  "&:hover fieldset": {
                    borderColor: "#3f51b5",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#3f51b5",
                  },
                },
              }}
            />
            <TextField
              label="Confirm Password"
              name="confirmpassword"
              type="password"
              value={formData.confirmpassword}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              sx={{
                "& .MuiInputBase-root": {
                  color: "#fff",
                },
                "& .MuiFormLabel-root": {
                  color: "black",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#555",
                  },
                  "&:hover fieldset": {
                    borderColor: "#3f51b5",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#3f51b5",
                  },
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 2,
                backgroundColor: "#FF4B2B",
                "&:hover": {
                  backgroundColor: "#FF6F61",
                },
              }}
            >
              Register
            </Button>

            <Typography align="center" sx={{ mt: 2 }}>
              Already have an account?{" "}
              <Link
                to="/login"
                style={{
                  textDecoration: "none",
                  color: "#3f51b5",
                  fontWeight: "bold",
                }}
              >
                Login here
              </Link>
            </Typography>
          </form>
          {message && (
            <Typography color="error" sx={{ mt: 2, textAlign: "center" }}>
              {message}
            </Typography>
          )}
        </Box>
      </Container>
    </div>
  );
};

export default RegistrationPage;

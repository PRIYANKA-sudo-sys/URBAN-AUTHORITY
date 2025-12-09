import React, { useState, useEffect } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import "../css/Admin.css";
import { useNavigate } from "react-router-dom";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

const Admin = () => {
  const [data, setData] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentRow, setCurrentRow] = useState({ name: "", email: "", password: "" });
  const [selectedPage, setSelectedPage] = useState("dashboard");
  const [municipals, setMunicipals] = useState([]);
  const [police, setPolice] = useState([]);
    const [settings, setSettings] = useState({
    name: "",
    email: "",
    phone: "",
    // profilePic: "",
  });
  const [totalMunicipals, setTotalMunicipals] = useState(0);
  const [totalPolice, setTotalPolice] = useState(0);
  const [openMunicipalDialog, setOpenMunicipalDialog] = useState(false);
  const [openPoliceDialog, setOpenPoliceDialog] = useState(false);
  const [newMunicipal, setNewMunicipal] = useState("");
  const [newPolice, setNewPolice] = useState("");

  const navigate = useNavigate();

  // Fetch all users from the backend
  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/getAllUsers");
      const users = response.data.data.map((user, index) => ({
        id: user._id || index,
        name: user.name,
        email: user.email,
        password: user.password, // Avoid exposing passwords in production
        role: user.userType || "N/A",
      }));
      setData(users);
      setTotalUsers(users.length);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetch('http://localhost:5000/models/adminDetail') // Replace with your backend API URL
      .then((response) => response.json())
      .then((data) => {
        // Format data for DataGrid (ensure an 'id' field exists)
        const formattedData = data.map((user, index) => ({
          id: user._id || index, // Use MongoDB _id or fallback index as unique identifier
          name: user.name,
          email: user.email,
          password: user.password, // Avoid this in production; sanitize sensitive data
        }));
        setData(formattedData);
      })
      .catch((error) => console.error('Error fetching user data:', error));
  }, []);


  useEffect(() => {
    const fetchAdminDetails = async () => {
        try {
            const response = await fetch('http://localhost:5000/adminDetails');
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            const data = await response.json();
            setSettings({
                name: data.name || 'N/A',
                email: data.email || 'N/A',
                phone: data.phone || 'N/A',
            });
        } catch (error) {
            console.error('Error fetching admin details:', error);
        }
    };

    fetchAdminDetails();
}, []);




  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/deleteUser/${id}`);
      const updatedData = data.filter((row) => row.id !== id);
      setData(updatedData);
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // Handle Edit
  const handleEdit = (row) => {
    setCurrentRow({
      id: row.id,
      name: row.name,
      email: row.email,
      password: row.password,
    });
    setEditDialogOpen(true);
  };

  // Save Edited Data
  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5000/editUser/${currentRow.id}`, {
        name: currentRow.name,
        email: currentRow.email,
        password: currentRow.password,
      });
      setData(data.map((row) => (row.id === currentRow.id ? currentRow : row)));
      setEditDialogOpen(false);
      setCurrentRow({ name: "", email: "", password: "" });
    } catch (error) {
      console.error("Error saving user changes:", error);
    }
  };

  // Cancel Edit
  const handleCancel = () => {
    setEditDialogOpen(false);
    setCurrentRow({ name: "", email: "", password: "" });
  };

  // Handle Logout
  // const handleLogout = () => {
  //   console.log("Logout clicked");
  //   // Implement logout functionality, e.g., clearing session data
  // };


  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userType");
    navigate("/login");
  };

 

  // Handle Add Municipal
  const handleAddMunicipal = () => {
    setMunicipals((prev) => [...prev, { name: newMunicipal }]);
    setOpenMunicipalDialog(false);
  };

  // Handle Add Police
  const handleAddPolice = () => {
    setPolice((prev) => [...prev, { name: newPolice }]);
    setOpenPoliceDialog(false);
  };

  return (
    <div className="container">
      <div className="navigation">
        <ul>
          <li>
            <a href="#" onClick={() => setSelectedPage("dashboard")}>
              <span><div className="icon">🏠</div>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("/MunicipalDetails"); }}>
              <span><div className="icon">🏢</div>Manage Municipal</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("/PoliceDetails"); }}>
              <span><div className="icon">👮</div>Manage Police</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage("settings")}>
              <span><div className="icon">⚙</div>Settings</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => { console.log("Logout clicked"); handleLogout(); }}>
              <span><div className="icon">🚪</div>Logout</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="main">
        {selectedPage === "dashboard" && (
          <div>
            <Typography variant="h3" color="Black" gutterBottom>
                         Admin Dashboard
                       </Typography>
                       <Box
                         display="flex"
                         justifyContent="center"
                         flexWrap="wrap"
                         marginBottom="30px"
                       >
                         <Card
                           sx={{
                             width: 300,
                             padding: "20px",
                             backgroundColor: "#ffffff",
                             boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                             borderRadius: "12px",
                           }}
                         >
                           <CardContent style={{ textAlign: "center" }}>
                             <Typography variant="h6" color="textSecondary" gutterBottom>
                               Total Registered Users
                             </Typography>
                             <Typography
                               variant="h3"
                               color="primary"
                               sx={{ fontWeight: "bold" }}
                             >
                               {totalUsers}
                             </Typography>
                           </CardContent>
                         </Card>
                       </Box>
            <DataGrid
              rows={data}
              getRowId={(row) => row.id}
              columns={[
                { field: "name", headerName: "Name", width: 200 },
                { field: "email", headerName: "Email", width: 200 },
                { field: "password", headerName: "Password", width: 200 },
                { field: "role", headerName: "Role", width: 150 },
                {
                  field: "actions",
                  headerName: "Actions",
                  width: 250,
                  renderCell: (params) => (
                    <div style={{ display: "flex", gap: "10px" }}>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleEdit(params.row)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleDelete(params.row.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  ),
                },
              ]}
              pageSize={10}
              rowsPerPageOptions={[5, 10, 20]}
              autoHeight
            />
          </div>
        )}

        {/* Manage Municipal */}
        {selectedPage === "municipal" && (
          <div>
            <h1>Manage Municipal</h1>
            <Button
              variant="contained"
              color="primary"
              onClick={() => setOpenMunicipalDialog(true)}
              sx={{ marginBottom: 2 }}
            >
              Add Municipal
            </Button>
            <DataGrid
              rows={municipals}
              columns={[{ field: "name", headerName: "Municipal Name", width: 200 }]}
              autoHeight
            />
          </div>
        )}

        {/* Manage Police */}
        {selectedPage === "police" && (
          <div>
            <h1>Manage Police</h1>
            <Button
              variant="contained"
              color="primary"
              onClick={() => setOpenPoliceDialog(true)}
              sx={{ marginBottom: 2 }}
            >
              Add Police
            </Button>
            <DataGrid
              rows={police}
              columns={[{ field: "name", headerName: "Police Name", width: 200 }]}
              autoHeight
            />
          </div>
        )}

        {/* Settings */}
        {selectedPage === "settings" && (
          <div>
            <h1>Settings</h1>
            <Box display="flex" justifyContent="center" alignItems="center" flexDirection="column" sx={{ padding: 2, backgroundColor: "#f9f9f9", borderRadius: "8px", boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", maxWidth: "400px", margin: "auto" }}>
              <Typography variant="h6" sx={{ marginBottom: 2 }}>Admin Details</Typography>
           
              <Card sx={{ width: "100%", backgroundColor: "#ffffff", boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)" }}>
                    <CardContent>
          <Typography variant="h6" color="textSecondary">
             Name:
          </Typography>
           <Typography variant="body1">{settings.name || "N/A"}</Typography>

           <Typography variant="h6" color="textSecondary" sx={{ marginTop: 2 }}>
             Email:
           </Typography>
          <Typography variant="body1">{settings.email || "N/A"}</Typography>

          <Typography variant="h6" color="textSecondary" sx={{ marginTop: 2 }}>
             Phone:
           </Typography>
           <Typography variant="body1">{settings.phone || "N/A"}</Typography>
           <Button
            variant="contained"
            color="error"
            onClick={handleLogout}
            sx={{ marginTop: 2 }}
          >
            Logout
          </Button>
        </CardContent>
              </Card>
            </Box>
          </div>
        )}
      </div>

      {/* Add Municipal Dialog */}
      <Dialog open={openMunicipalDialog} onClose={() => setOpenMunicipalDialog(false)}>
        <DialogTitle>Add Municipal</DialogTitle>
        <DialogContent>
          <TextField
            label="Municipal Name"
            fullWidth
            value={newMunicipal}
            onChange={(e) => setNewMunicipal(e.target.value)}
            sx={{ marginBottom: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenMunicipalDialog(false)} color="secondary">Cancel</Button>
          <Button onClick={handleAddMunicipal} color="primary">Add</Button>
        </DialogActions>
      </Dialog>

      {/* Add Police Dialog */}
      <Dialog open={openPoliceDialog} onClose={() => setOpenPoliceDialog(false)}>
        <DialogTitle>Add Police</DialogTitle>
        <DialogContent>
          <TextField
            label="Police Name"
            fullWidth
            value={newPolice}
            onChange={(e) => setNewPolice(e.target.value)}
            sx={{ marginBottom: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPoliceDialog(false)} color="secondary">Cancel</Button>
          <Button onClick={handleAddPolice} color="primary">Add</Button>
        </DialogActions>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onClose={handleCancel}>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            fullWidth
            value={currentRow.name}
            onChange={(e) => setCurrentRow({ ...currentRow, name: e.target.value })}
            sx={{ marginBottom: 2 }}
          />
          <TextField
            label="Email"
            fullWidth
            value={currentRow.email}
            onChange={(e) => setCurrentRow({ ...currentRow, email: e.target.value })}
            sx={{ marginBottom: 2 }}
          />
          <TextField
            label="Password"
            fullWidth
            type="password"
            value={currentRow.password}
            onChange={(e) => setCurrentRow({ ...currentRow, password: e.target.value })}
            sx={{ marginBottom: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel} color="secondary">Cancel</Button>
          <Button onClick={handleSave} color="primary">Save</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Admin;
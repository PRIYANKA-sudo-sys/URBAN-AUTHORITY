import React, { useState, useEffect } from "react";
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
import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MunicipalDetails = () => {
  const navigate = useNavigate();
  const [municipalData, setMunicipalData] = useState([]);
   const [data, setData] = useState([]);
  const [totalMunicipal, setTotalMunicipal] = useState(0);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentRow, setCurrentRow] = useState({ id: "", name: "", email: "", role: "" });
  const [selectedPage, setSelectedPage] = useState("municipal");
  const [settings, setSettings] = useState({ name: " ", email: " ", phone: " " });

  // Fetch municipal data when component mounts
  useEffect(() => {
    const fetchMunicipalDetails = async () => {
      try {
        const response = await axios.get("http://localhost:5000/municipalityDetails");
        const data = response.data;

        if (data.status === "ok") {
          const formattedData = data.data.map((user, index) => ({
            id: user._id || index,
            name: user.name,
            email: user.email,
            role: user.userType || "Municipal",
          }));

          setMunicipalData(formattedData);
          setTotalMunicipal(formattedData.length);
        } else {
          console.error("Failed to fetch municipal details:", data.message);
        }
      } catch (error) {
        console.error("Error fetching municipal details:", error);
      }
    };

    fetchMunicipalDetails();
  }, []);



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




  // Handle Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/deleteUser/${id}`);
      const updatedData = municipalData.filter((row) => row.id !== id);
      setMunicipalData(updatedData);
      setTotalMunicipal(updatedData.length);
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
      role: row.role,
    });
    setEditDialogOpen(true);
  };

  // Save Edited Data
  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5000/editUser/${currentRow.id}`, {
        name: currentRow.name,
        email: currentRow.email,
        role: currentRow.role,
      });

      const updatedData = municipalData.map((row) =>
        row.id === currentRow.id ? currentRow : row
      );
      setMunicipalData(updatedData);
      setEditDialogOpen(false);
    } catch (error) {
      console.error("Error saving user changes:", error);
    }
  };



  
  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userType");
    navigate("/login");
  };

  // Cancel Edit
  const handleCancel = () => {
    setEditDialogOpen(false);
    setCurrentRow({ name: "", email: "", role: "" });
  };

  return (
    <div className="container">
      <div className="navigation" style={{ marginBottom: "20px" }}>
        <ul style={{ listStyleType: "none", padding: 0 }}>
        <li style={{ marginBottom: "10px" }}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("/adminHome");
              }}
            >
              <span>
                <div className="icon">🏠</div>
                Dashboard
              </span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage("/municipal")}>
              <span><div className="icon">🏢</div>Manage Municipal</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => navigate("/policedetails")}>
              <span><div className="icon">👮</div>Manage Police</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage("settings")}>
              <span><div className="icon">⚙</div>Settings</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => handleLogout()}>
              <span><div className="icon">🚪</div>Logout</span>
            </a>
          </li>
        </ul>
      </div>

      <div
        className="main"
        style={{
          backgroundColor: "#f9fafb",
          padding: "20px",
          minHeight: "100vh",
        }}
      >
        {selectedPage === "municipal" && (
          <div>
            <Typography variant="h3" color="Black" gutterBottom>
              Municipal Dashboard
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
                    Total Registered Municipalities
                  </Typography>
                  <Typography
                    variant="h3"
                    color="primary"
                    sx={{ fontWeight: "bold" }}
                  >
                    {totalMunicipal}
                  </Typography>
                </CardContent>
              </Card>
            </Box>

            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <DataGrid
                rows={municipalData}
                getRowId={(row) => row.id}
                columns={[
                  { field: "name", headerName: "Name", width: 200 },
                  { field: "email", headerName: "Email", width: 200 },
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
                          style={{ fontSize: "14px" }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="contained"
                          color="error"
                          onClick={() => handleDelete(params.row.id)}
                          style={{ fontSize: "14px" }}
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
                style={{ fontSize: "14px" }}
              />
            </div>
          </div>
        )}

        {selectedPage === "settings" && (
          <div>
            <Typography variant="h3" color="Black" gutterBottom>
              Settings
            </Typography>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              flexDirection="column"
              sx={{
                padding: 2,
                backgroundColor: "#f9f9f9",
                borderRadius: "8px",
                boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                maxWidth: "400px",
                margin: "auto",
              }}
            >
              <Typography variant="h6" sx={{ marginBottom: 2 }}>
                Admin Details
              </Typography>
              
              <Card
                sx={{
                  width: "100%",
                  backgroundColor: "#ffffff",
                  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                }}
              >
                <CardContent>
                  <Typography variant="h6" color="textSecondary">
                    Name:
                  </Typography>
                  <Typography variant="body1">
                    {settings.name || "N/A"}
                  </Typography>

                  <Typography
                    variant="h6"
                    color="textSecondary"
                    sx={{ marginTop: 2 }}
                  >
                    Email:
                  </Typography>
                  <Typography variant="body1">
                    {settings.email || "N/A"}
                  </Typography>

                  <Typography
                    variant="h6"
                    color="textSecondary"
                    sx={{ marginTop: 2 }}
                  >
                    Phone:
                  </Typography>
                  <Typography variant="body1">
                    {settings.phone || "N/A"}
                  </Typography>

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

        <Dialog open={editDialogOpen} onClose={handleCancel}>
          <DialogTitle>Edit Municipal Details</DialogTitle>
          <DialogContent>
            <TextField
              label="Name"
              fullWidth
              value={currentRow.name}
              onChange={(e) => setCurrentRow({ ...currentRow, name: e.target.value })}
              margin="normal"
            />
            <TextField
              label="Email"
              fullWidth
              value={currentRow.email}
              onChange={(e) => setCurrentRow({ ...currentRow, email: e.target.value })}
              margin="normal"
            />
            <TextField
              label="Role"
              fullWidth
              value={currentRow.role}
              onChange={(e) => setCurrentRow({ ...currentRow, role: e.target.value })}
              margin="normal"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCancel} color="secondary">
              Cancel
            </Button>
            <Button onClick={handleSave} color="primary">
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
};

export default MunicipalDetails;
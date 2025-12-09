import React, { useState, useEffect } from "react";
import axios from "axios";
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
  TableCell,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TextField,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const MunicipalityDashboard = () => {
  const [licenses, setLicenses] = useState([]);
  const [renewalLicenses, setRenewalLicenses] = useState([]);
  const [openRenewalDialog, setOpenRenewalDialog] = useState(false);
   const [renewalDate, setRenewalDate] = useState("");
    const [openLicenseDialog, setOpenLicenseDialog] = useState(false);
  const [selectedPage, setSelectedPage] = useState("dashboard");
  const [newLicense, setNewLicense] = useState({
    fullName: "",
    licenseName: "",
    licenseNumber: "",
    email: "",
    dateOfBirth: "",
    duration: "",
    nationality: "",
    address: "",
  });
   const [newRenewal, setNewRenewal] = useState("");
   const [settings, setSettings] = useState({
       name: "",
       email: "",
       phone: "",
     });
  const [editingLicense, setEditingLicense] = useState(null);
  const [licenseNumber, setLicenseNumber] = useState("");
  const [updatedData, setUpdatedData] = useState({});
  const [complaints, setComplaints] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [editingComplaint, setEditingComplaint] = useState(null);
  const [editingPermission, setEditingPermission] = useState(null);
  const [updatedComplaint, setUpdatedComplaint] = useState({});
  const [updatedPermission, setUpdatedPermission] = useState({});
  const navigate = useNavigate();
  const [renewedLicenses, setRenewedLicenses] = useState([]);
  
  const handleAddLicense = () => {
      if (newLicense && licenseNumber && renewalDate) {
        setLicenses([
          ...licenses,
          {
            id: licenses.length + 1,
            name: newLicense,
            licenseNumber,
            renewalDate,
          },
        ]);
        setNewLicense("");
        setLicenseNumber("");
        setRenewalDate("");
        setOpenLicenseDialog(false);
      }
    };
  
    const handleAddRenewal = () => {
      if (newRenewal && licenseNumber && renewalDate) {
        setRenewalLicenses([
          ...renewalLicenses,
          {
            id: renewalLicenses.length + 1,
            name: newRenewal,
            licenseNumber,
            renewalDate,
          },
        ]);
        setNewRenewal("");
        setLicenseNumber("");
        setRenewalDate("");
        setOpenRenewalDialog(false);
      }
    };
  
// Fetch all municipal licenses
const fetchLicenses = async () => {
  try {
    const response = await fetch("http://localhost:5000/getLicenses?userType=Municipal");
    const result = await response.json();
    if (response.ok) {
      setLicenses(result.licenses); // Set all licenses for municipality
    } else {
      alert(result.error || "Failed to fetch municipal licenses");
    }
  } catch (error) {
    console.error("Error fetching municipal licenses:", error);
    alert("An error occurred while fetching municipal licenses.");
  }
};


useEffect(() => {
  fetchLicenses();
  
}, []);
  
useEffect(() => {
  const fetchRenewedLicenses = async () => {
      try {
          const response = await axios.get("http://localhost:5000/getRenewedLicenses?userType=Municipal");
          const data = response.data;

          if (data.renewalLicenses) {
              setRenewedLicenses(data.renewalLicenses);
          }
      } catch (error) {
          console.error("Error fetching renewed licenses:", error);
      }
  };

  fetchRenewedLicenses();
}, []);

  const handleEdit = (license) => {
    setEditingLicense(license);
    setUpdatedData({ ...license });
  };
  
  const handleSaveEdit = async () => {
    try {
        const response = await fetch(`http://localhost:5000/updateLicense/${editingLicense._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedData),
        });
        const result = await response.json();
        if (response.ok) {
            alert("License updated successfully");
            setLicenses((prev) =>
                prev.map((license) => (license._id === editingLicense._id ? result.license : license))
            );
            setEditingLicense(null);
        } else {
            alert(result.error || "Failed to update license");
        }
    } catch (error) {
        console.error("Error updating license:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
        const response = await fetch(`http://localhost:5000/deleteLicense/${id}`, {
            method: "DELETE",
        });
        if (response.ok) {
            alert("License deleted successfully");
            setLicenses((prev) => prev.filter((license) => license._id !== id));
        } else {
            const result = await response.json();
            alert(result.error || "Failed to delete license");
        }
    } catch (error) {
        console.error("Error deleting license:", error);
    }
  };
  
  const handleApprove = async (id) => {
    try {
        const response = await fetch(`http://localhost:5000/approveLicense/${id}`, {
            method: "POST",
        });
        const result = await response.json();
        if (response.ok) {
            alert("License approved successfully");
            setLicenses((prevLicenses) =>
                prevLicenses.map((license) =>
                    license._id === id ? { ...license, status: "Approved" } : license
                )
            );
        } else {
            alert(result.error || "Failed to approve license");
        }
    } catch (error) {
        console.error("Error approving license:", error);
        alert("An error occurred while approving the license.");
    }
  };
  
  const handleDeny = async (id) => {
    try {
        const response = await fetch(`http://localhost:5000/denyLicense/${id}`, {
            method: "POST",
        });
        const result = await response.json();
        if (response.ok) {
            alert("License denied successfully");
            setLicenses((prevLicenses) =>
                prevLicenses.map((license) =>
                    license._id === id ? { ...license, status: "Denied" } : license
                )
            );
        } else {
            alert(result.error || "Failed to deny license");
        }
    } catch (error) {
        console.error("Error denying license:", error);
        alert("An error occurred while denying the license.");
    }
  };
  
  const handleUpdateStatus = async (id, newStatus) => {
    try {
        const response = await fetch(`http://localhost:5000/updateLicenseStatus/${id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: newStatus }),
        });
  
        const result = await response.json();
        if (response.ok) {
            alert(`License ${newStatus} successfully`);
            setLicenses((prevLicenses) =>
                prevLicenses.map((license) =>
                    license._id === id ? { ...license, status: newStatus } : license
                )
            );
        } else {
            alert(result.error || "Failed to update license status");
        }
    } catch (error) {
        console.error(`Error updating license to ${newStatus}:`, error);
    }
  };
 
  const fetchMunicipalDetails = async () => {
    try {
      const response = await fetch("http://localhost:5000/getmunicipalityDetails");
      const data = await response.json();
      if (response.ok) {
        setSettings({
          name: data.name,
          email: data.email,
          phone: data.phone,
        });
      } else {
        console.error("Error fetching municipal details:", data.message);
      }
    } catch (error) {
      console.error("Error fetching municipal details:", error);
    }
  };
  
  useEffect(() => {
    if (selectedPage === "settings") {
      fetchMunicipalDetails();
    }
  }, [selectedPage]);


  //----------------------------------Complaints and Permissions----------------------------------//

 // Fetch complaints
 const fetchComplaints = async () => {
  try {
    const response = await fetch(`http://localhost:5000/api/complaints`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result = await response.json();
    if (response.ok) {
      setComplaints(result.data); // Update state with fetched complaints
    } else {
      alert(result.error || "Failed to fetch complaints.");
    }
  } catch (error) {
    console.error("Error fetching complaints:", error);
    alert("An error occurred while fetching complaints.");
  }
};

const fetchPermissions = async () => {
  try {
    const response = await fetch(`http://localhost:5000/api/permissions`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result = await response.json();
    if (response.ok) {
      setPermissions(result.data); // Update state with fetched permissions
    } else {
      alert(result.error || "Failed to fetch permissions.");
    }
  } catch (error) {
    console.error("Error fetching permissions:", error);
    alert("An error occurred while fetching permissions.");
  }
};


// Delete a complaint
const handleDeleteComplaint = async (id) => {
  try {
    const response = await fetch(`http://localhost:5000/api/complaints/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      alert("Complaint deleted successfully");
      setComplaints(complaints.filter((complaint) => complaint._id !== id));
    } else {
      alert("Failed to delete complaint");
    }
  } catch (error) {
    console.error("Error deleting complaint:", error);
    alert("An error occurred while deleting the complaint.");
  }
};

// Delete a permission
const handleDeletePermission = async (id) => {
  try {
    const response = await fetch(`http://localhost:5000/api/permissions/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      alert("Permission deleted successfully");
      setPermissions(permissions.filter((permission) => permission._id !== id));
    } else {
      alert("Failed to delete permission");
    }
  } catch (error) {
    console.error("Error deleting permission:", error);
    alert("An error occurred while deleting the permission.");
  }
};

// Save edited complaint
const handleSaveComplaintEdit = async () => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/complaints/${editingComplaint._id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedComplaint),
      }
    );
    if (response.ok) {
      alert("Complaint updated successfully");
      fetchComplaints(); // Refresh complaints
      setEditingComplaint(null); // Exit edit mode
    } else {
      alert("Failed to update complaint");
    }
  } catch (error) {
    console.error("Error updating complaint:", error);
    alert("An error occurred while updating the complaint.");
  }
};

// Save edited permission
const handleSavePermissionEdit = async () => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/permissions/${editingPermission._id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPermission),
      }
    );
    if (response.ok) {
      alert("Permission updated successfully");
      fetchPermissions(); // Refresh permissions
      setEditingPermission(null); // Exit edit mode
    } else {
      alert("Failed to update permission");
    }
  } catch (error) {
    console.error("Error updating permission:", error);
    alert("An error occurred while updating the permission.");
  }
};

useEffect(() => {
  if (selectedPage === "complaints") {
    fetchComplaints();
  } else if (selectedPage === "permissions") {
    fetchPermissions();
  }
}, [selectedPage]);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userType");
    navigate("/login");
  };
  
  return (
    <div className="container">
      <div className="navigation">
        <ul>
          <li>
            <a href="#" onClick={() => setSelectedPage("dashboard")}>
              <span>
                <div className="icon">🏠</div>
                Dashboard
              </span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage("manageLicense")}>
              <span>
                <div className="icon">📜</div>
                Manage Licenses
              </span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage("renewLicense")}>
              <span>
                <div className="icon">🔄</div>
                Manage Renewal Licenses
              </span>
            </a>
          </li>
          <li><a href="#" onClick={() => setSelectedPage('permissions')}>
          <span>
          <div className="icon">🔒</div>
          Manage Permissions
          </span>
          </a>
          </li>
          <li><a href="#" onClick={() => setSelectedPage('complaints')}>
          <span>
          <div className="icon">📝</div>
          Manage Complaints
          </span>
          </a></li>
          <li>
            <a href="#" onClick={() => setSelectedPage("settings")}>
              <span>
                <div className="icon">⚙</div>
                Settings
              </span>
            </a>
          </li>
          
          <li>
            <a href="#" onClick={handleLogout}>
              <span>
                <div className="icon">🚪</div>
                Logout
              </span>
            </a>
          </li>
        </ul>
      </div>


      <div className="main">
        {selectedPage === "dashboard" && (
          <div>
            <h1>Municipality Management Dashboard</h1>
            <Box display="flex" justifyContent="space-between" flexWrap="wrap">
              <Card sx={{ width: 250, margin: 2, backgroundColor: "#f3f4f6" }}>
                <CardContent>
                  <Typography variant="h6" color="textSecondary">
                    Total Licenses
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {licenses.length}
                  </Typography>
                </CardContent>
              </Card>
              <Card sx={{ width: 250, margin: 2, backgroundColor: "#f3f4f6" }}>
                <CardContent>
                  <Typography variant="h6" color="textSecondary">
                    Total Renewals
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {renewedLicenses.length}
                  </Typography>
                </CardContent>
              </Card>
              <Card sx={{ width: 250, margin: 2, backgroundColor: "#f3f4f6" }}>
                <CardContent>
                  <Typography variant="h6" color="textSecondary">
                    Total Complaints
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {complaints.length}
                  </Typography>
                </CardContent>
              </Card>
              <Card sx={{ width: 250, margin: 2, backgroundColor: "#f3f4f6" }}>
                <CardContent>
                  <Typography variant="h6" color="textSecondary">
                    Total Permissions
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {permissions.length}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </div>
        )}

{selectedPage === "manageLicense" && (
    <div>
        <h1>Manage Licenses</h1>
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell align="center">Name</TableCell>
                        <TableCell align="center">License Name</TableCell>
                        <TableCell align="center">License Number</TableCell>
                        <TableCell align="center">Email</TableCell>
                        <TableCell align="center">Date of Birth</TableCell>
                        <TableCell align="center">Duration</TableCell>
                        <TableCell align="center">Nationality</TableCell>
                        <TableCell align="center">Address</TableCell>
                        <TableCell align="center">Actions</TableCell>
                        <TableCell align="center">Status</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {licenses.map((license) => (
                        <TableRow key={license.licenseNumber}>
                            {editingLicense && editingLicense._id === license._id ? (
                                <>
                                    {/* Editable fields */}
                                    <TableCell align="center">
                                        <TextField
                                            value={updatedData.Name}
                                            onChange={(e) =>
                                                setUpdatedData({ ...updatedData, Name: e.target.value })
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <TextField
                                            value={updatedData.LName}
                                            onChange={(e) =>
                                                setUpdatedData({ ...updatedData, LName: e.target.value })
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <TextField
                                            value={updatedData.licenseNumber}
                                            disabled
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <TextField
                                            value={updatedData.email}
                                            onChange={(e) =>
                                                setUpdatedData({ ...updatedData, email: e.target.value })
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <TextField
                                            type="date"
                                            value={updatedData.dateOfBirth}
                                            onChange={(e) =>
                                                setUpdatedData({ ...updatedData, dateOfBirth: e.target.value })
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <TextField
                                            value={updatedData.duration}
                                            onChange={(e) =>
                                                setUpdatedData({ ...updatedData, duration: e.target.value })
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <TextField
                                            value={updatedData.nationality}
                                            onChange={(e) =>
                                                setUpdatedData({ ...updatedData, nationality: e.target.value })
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <TextField
                                            value={updatedData.address}
                                            onChange={(e) =>
                                                setUpdatedData({ ...updatedData, address: e.target.value })
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button variant="contained" color="primary" onClick={handleSaveEdit}>
                                            Save
                                        </Button>
                                        <Button variant="outlined" onClick={() => setEditingLicense(null)}>
                                            Cancel
                                        </Button>
                                    </TableCell>
                                    <TableCell align="center">
                                        N/A
                                    </TableCell>
                                </>
                            ) : (
                                <>
                                    {/* Read-only fields */}
                                    <TableCell align="center">{license.Name}</TableCell>
                                    <TableCell align="center">{license.LName}</TableCell>
                                    <TableCell align="center">{license.licenseNumber}</TableCell>
                                    <TableCell align="center">{license.email}</TableCell>
                                    <TableCell align="center">
                                        {new Date(license.dateOfBirth).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell align="center">{license.duration}</TableCell>
                                    <TableCell align="center">{license.nationality}</TableCell>
                                    <TableCell align="center">{license.address}</TableCell>
                                    <TableCell align="center">
                                        <Button
                                            variant="outlined"
                                            onClick={() => handleEdit(license)}
                                            sx={{ marginRight: 1 }}
                                        >
                                            Edit
                                        </Button>
                                        <Button
                                            variant="contained"
                                            color="secondary"
                                            onClick={() => handleDelete(license._id)}
                                        >
                                            Delete
                                        </Button>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button
                                            variant="contained"
                                            color="success"
                                            onClick={() => handleUpdateStatus(license._id, "Approved")}
                                            sx={{ marginRight: 1 }}
                                        >
                                            Approve
                                        </Button>
                                        <Button
                                            variant="contained"
                                            color="error"
                                            onClick={() => handleUpdateStatus(license._id, "Denied")}
                                        >
                                            Deny
                                        </Button>
                                    </TableCell>
                                </>
                            )}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
)}
     
{selectedPage === "renewLicense" && (
    <div>
        <h1>Manage Renewal Licenses</h1>
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell align="center">License Number</TableCell>
                        <TableCell align="center">Name</TableCell>
                        <TableCell align="center">Duration</TableCell>
                        <TableCell align="center">Action</TableCell>
                        <TableCell align="center">Status</TableCell>
                    </TableRow>
                </TableHead>
               <TableBody>
                         {renewedLicenses.map(license => (
                           <TableRow key={license.licenseNumber}>
                             {editingLicense && editingLicense._id === license._id ? (
                               <>
                                     {/* Editable fields */}
                                     
                                     <TableCell align="center">
                                       <TextField
                                         value={updatedData.licenseNumber}
                                         disabled
                                       />
                                     </TableCell>
                                     <TableCell align="center">
                                       <TextField
                                         value={updatedData.Name}
                                         onChange={(e) =>
                                         setUpdatedData({ ...updatedData, Name: e.target.value })}
                                       />
                                     </TableCell>
                                     <TableCell align="center">
                                       <TextField
                                         value={updatedData.duration}
                                         onChange={(e) =>
                                         setUpdatedData({ ...updatedData, duration: e.target.value })
                                         }
                                       />
                                     </TableCell>
                                     <TableCell align="center">
                                       <TextField
                                         value={updatedData.status}
                                         onChange={(e) =>
                                           setUpdatedData({ ...updatedData, status: e.target.value})
                                         }
                                       />
                                     </TableCell>
                                     <TableCell align="center">
                                     <Button variant="contained" color="primary" onClick={handleSaveEdit}>
                                         Save
                                     </Button>
                                     <Button variant="outlined" onClick={() => setEditingLicense(null)}>
                                         Cancel
                                     </Button>
                                     </TableCell>
                                     <TableCell align="center">
                                          N/A
                                     </TableCell>
                               </>
                             ):(
                               <>
                             <TableCell align="center">{license.licenseNumber}</TableCell>
                             <TableCell align="center">{license.Name}</TableCell> 
                             <TableCell align="center">{license.duration}</TableCell>
                             {/* <TableCell align="center">{license.status}</TableCell> */}
                             <TableCell align="center">
                             <Button
                                 variant="outlined"
                                 onClick={() => handleEdit(license)}
                                 sx={{ marginRight: 1 }}
                             >
                                 Edit
                             </Button>
                             <Button
                                 variant="contained"
                                 color="secondary"
                                 onClick={() => handleDelete(license._id)}
                             >
                                 Delete
                             </Button>
                             </TableCell>
                                 <TableCell align="center">
                                 <Button
                                   variant="contained"
                                   color="success"
                                   onClick={() => handleUpdateStatus(license._id, "Renewed")}
                                   sx={{ marginRight: 1 }}
                                 >
                                 Renewed
                                 </Button>
                                 <Button
                                   variant="contained"
                                   color="error"
                                   onClick={() => handleUpdateStatus(license._id, "Denied")}
                                 >
                                 Deny
                                 </Button>
                             </TableCell>
               
                             </>
                             )}
                             
                           </TableRow>
                         ))}
                       </TableBody>
            </Table>
        </TableContainer>
    </div>
)}
{selectedPage === "settings" && (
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
      Municipal Details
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
          onClick={() => navigate("/login")}
          sx={{ marginTop: 2 }}
        >
          Logout
        </Button>
      </CardContent>
    </Card>
  </Box>
)}

{selectedPage === "complaints" && (
  <div>
    <h1>Manage Complaints</h1>
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell align="center">Title</TableCell>
            <TableCell align="center">Description</TableCell>
            <TableCell align="center">Email</TableCell>
            <TableCell align="center">Created At</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {complaints.map((complaint) => (
            <TableRow key={complaint._id}>
              {editingComplaint && editingComplaint._id === complaint._id ? (
                <>
                  <TableCell align="center">
                    <TextField
                      value={updatedComplaint.title || ""}
                      onChange={(e) =>
                        setUpdatedComplaint({
                          ...updatedComplaint,
                          title: e.target.value,
                        })
                      }
                    />
                  </TableCell>
                  <TableCell align="center">
                    <TextField
                      value={updatedComplaint.description || ""}
                      onChange={(e) =>
                        setUpdatedComplaint({
                          ...updatedComplaint,
                          description: e.target.value,
                        })
                      }
                    />
                  </TableCell>
                  <TableCell align="center">{complaint.email}</TableCell>
                  <TableCell align="center">
                    {new Date(complaint.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleSaveComplaintEdit}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => setEditingComplaint(null)}
                    >
                      Cancel
                    </Button>
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell align="center">{complaint.title}</TableCell>
                  <TableCell align="center">{complaint.description}</TableCell>
                  <TableCell align="center">{complaint.email}</TableCell>
                  <TableCell align="center">
                    {new Date(complaint.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      onClick={() => {
                        setEditingComplaint(complaint);
                        setUpdatedComplaint(complaint);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={() => handleDeleteComplaint(complaint._id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </div>
)}

{selectedPage === "permissions" && (
  <div>
    <h1>Manage Permissions</h1>
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell align="center">Title</TableCell>
            <TableCell align="center">Description</TableCell>
            <TableCell align="center">Email</TableCell>
            <TableCell align="center">Created At</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {permissions.map((permission) => (
            <TableRow key={permission._id}>
              {editingPermission && editingPermission._id === permission._id ? (
                <>
                  <TableCell align="center">
                    <TextField
                      value={updatedPermission.title || ""}
                      onChange={(e) =>
                        setUpdatedPermission({
                          ...updatedPermission,
                          title: e.target.value,
                        })
                      }
                    />
                  </TableCell>
                  <TableCell align="center">
                    <TextField
                      value={updatedPermission.description || ""}
                      onChange={(e) =>
                        setUpdatedPermission({
                          ...updatedPermission,
                          description: e.target.value,
                        })
                      }
                    />
                  </TableCell>
                  <TableCell align="center">{permission.email}</TableCell>
                  <TableCell align="center">
                    {new Date(permission.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleSavePermissionEdit}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => setEditingPermission(null)}
                    >
                      Cancel
                    </Button>
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell align="center">{permission.title}</TableCell>
                  <TableCell align="center">{permission.description}</TableCell>
                  <TableCell align="center">{permission.email}</TableCell>
                  <TableCell align="center">
                    {new Date(permission.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      onClick={() => {
                        setEditingPermission(permission);
                        setUpdatedPermission(permission);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={() => handleDeletePermission(permission._id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </div>
)}
  
  {/* Add License Dialog */}
        <Dialog open={openLicenseDialog} onClose={() => setOpenLicenseDialog(false)}>
          <DialogTitle>Add License</DialogTitle>
          <DialogContent>
            <TextField
              label="License Name"
              fullWidth
              value={newLicense}
              onChange={(e) => setNewLicense(e.target.value)}
              sx={{ marginBottom: 2 }}
            />
            <TextField
              label="License Number"
              fullWidth
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              sx={{ marginBottom: 2 }}
            />
            <TextField
              label="Renewal Date"
              fullWidth
              type="date"
              value={renewalDate}
              onChange={(e) => setRenewalDate(e.target.value)}
              sx={{ marginBottom: 2 }}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenLicenseDialog(false)} color="secondary">
              Cancel
            </Button>
            <Button onClick={handleAddLicense} color="primary">
              Add
            </Button>
          </DialogActions>
        </Dialog>

        {/* Add Renewal License Dialog */}
        <Dialog open={openRenewalDialog} onClose={() => setOpenRenewalDialog(false)}>
          <DialogTitle>Add Renewal License</DialogTitle>
          <DialogContent>
            <TextField
              label="Renewal License Name"
              fullWidth
              value={newRenewal}
              onChange={(e) => setNewRenewal(e.target.value)}
              sx={{ marginBottom: 2 }}
            />
            <TextField
              label="License Number"
              fullWidth
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              sx={{ marginBottom: 2 }}
            />
            <TextField
              label="Renewal Date"
              fullWidth
              type="date"
              value={renewalDate}
              onChange={(e) => setRenewalDate(e.target.value)}
              sx={{ marginBottom: 2 }}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenRenewalDialog(false)} color="secondary">
              Cancel
            </Button>
            <Button onClick={handleAddRenewal} color="primary">
              Add
            </Button>
          </DialogActions>
        </Dialog>
      </div>
      
    </div>
  );
};

export default MunicipalityDashboard;
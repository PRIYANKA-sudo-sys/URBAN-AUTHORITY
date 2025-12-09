import React, { useState, useEffect} from 'react';
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Button,
    Container,
    TextField,
    Box,
    FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Grid,
    Tab,
} from '@mui/material';
import "../css/User.css";
import axios from 'axios';

const User = () => {
    const [name, setName] = useState('');
    const [lname, setLName] = useState('');
    const [licenseNumber, setLicenseNumber] = useState('');
    const [renewalDate, setRenewalDate] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [permissions, setPermissions] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [licenses, setLicenses] = useState([]);
    const [renewalLicenses, setRenewalLicenses] = useState([]);
    const [settings, setSettings] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [dialogType, setDialogType] = useState('');
   const [userDetails, setUserDetails] = useState({});
    const [currentPage, setCurrentPage] = useState('home');
    const [selectedCategory, setSelectedCategory] = useState(''); // New state for category
    const [duration, setDuration] = useState('');
    const [searchName, setSearchName] = useState('');
    const [userLicenses, setUserLicenses] = useState([]);
    const [loading, setLoading] = useState([]);
    const [complaintTitle, setComplaintTitle] = useState('');
   const [complaintDescription, setComplaintDescription] = useState('');
   const [permissionTitle, setPermissionTitle] = useState('');
   const [permissionDescription, setPermissionDescription] = useState('');    
    const handleOpenDialog = (type, category = '') => {
        setName('');
        setLicenseNumber('');
        setRenewalDate('');
        setDescription('');
        setDialogType(type);
        setSelectedCategory(category);
        setOpenDialog(true);
    };
    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedCategory('');
    };
    const generateLicenseNumber = () => {
        return `LIC-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    };
   
//<<<<<<<<<<<<<<<<<----------------------LICENSE CODE----------------------------------------------------------------------------
    const handleAddLicense = async () => {
        const licenseData = {
            Name: name,
            LName: lname,
            licenseNumber: generateLicenseNumber(),
            dateOfBirth: new Date(renewalDate).toISOString().split("T")[0],
            nationality: description,
            address: address,
            duration,
            email: userDetails.email, // Add email to license
            category: selectedCategory,
        };
    
        try {
            const response = await fetch("http://localhost:5000/applyLicense", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(licenseData),
            });
    
            const result = await response.json();
            if (response.ok) {
                alert("License applied successfully");
                setLicenses([...licenses, result.license]); // Map response data correctly here
            } else {
                alert(result.error || "Failed to apply license");
            }
        } catch (error) {
            console.error("Error applying license:", error);
            alert("An error occurred while applying for the license.");
        }
    };
    const handleAddRenewalLicense = async () => {
        const renewalData = {
            licenseNumber,
            newDuration: duration, // Updated duration for renewal
            newName: name, // Updated name for renewal
        };
    
        try {
            const response = await fetch("http://localhost:5000/renewLicense", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(renewalData),
            });
    
            const result = await response.json();
            if (response.ok) {
                alert("License renewal requested succesfully");
                setRenewalLicenses([...renewalLicenses, result.license]); // Update state with the renewed license
            } else {
                alert(result.error || "Failed to renew license");
            }
        } catch (error) {
            console.error("Error renewing license:", error);
            alert("An error occurred while renewing the license.");
        }
    };
    const fetchLicensesByNameAndEmail = async () => {
        const token = localStorage.getItem("token");
        if (!token) return;
    
        try {
            // Fetch user details to get the email
            const userResponse = await fetch("http://localhost:5000/getUserDetails", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token }),
            });
    
            const userData = await userResponse.json();
            if (userData.status !== "ok") {
                return alert("Failed to fetch user details.");
            }
    
            const email = userData.data.email;
    
            // Fetch licenses by name and email
            const response = await fetch(`http://localhost:5000/getLicensesByNameAndEmail?name=${searchName}&email=${email}`);
            const data = await response.json();
    
            if (response.ok) {
                setUserLicenses(data.licenses);
            } else {
                alert(data.error || "No licenses found for the given name and email.");
            }
        } catch (error) {
            console.error("Error fetching licenses by name and email:", error);
            alert("An error occurred while fetching licenses.");
        }
    };

    const fetchRenewalLicenses = async (userName) => {
      try {
          const response = await fetch("http://localhost:5000/getLicenses");
          const result = await response.json();

          const renewLicense = result.licenses;
          console.log("userDetails.name", userName);

          const filteredRes = renewLicense.filter(item => item.Name === userName);


          setRenewalLicenses(filteredRes);
          // if (response.ok) {
          //     const filteredRes = result.map((item) => item.Name === userDetails.name);
          //     console.log("filteredRes",filteredRes);
          //     console.log("result.licenses",result.licenses);
          //     setRenewalLicenses(result.licenses);
          // } else {
          //     alert(result.error || "Failed to fetch renewal licenses");
          // }
      } catch (error) {
          console.error("Error fetching renewal licenses:", error);
      }
  };
  
  // Fetch licenses on component mount
  useEffect(() => {
    console.log("userDetails", userDetails);
      fetchRenewalLicenses(userDetails.name);
  }, [userDetails]);

//<<<<<<<<<<<<<<<<<----------------------END  LICENSE CODE--------------------------------------------------------------------------


//<<<<<<<<<<-----------------------------------------COMPLAINT CODE-----------------------------------------------------------------
const handleAddComplaint = async () => {
  if (!complaintTitle.trim() || !complaintDescription.trim()) {
    alert("Title, description, and email are required");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/complaints", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: complaintTitle,
        description: complaintDescription,
        email: userDetails.email || "example@example.com", // Use fallback if email is undefined
      }),
    });

    const result = await response.json();
    if (response.ok) {
      alert("Complaint submitted successfully");
      fetchComplaints(); // Refresh complaints
    } else {
      alert(result.error || "Failed to submit complaint");
    }
  } catch (error) {
    console.error("Error submitting complaint:", error);
    alert("An error occurred while submitting the complaint.");
  }
};

const fetchComplaints = async () => {
  const email = userDetails.email; // Ensure the logged-in user's email is available
  setLoading(true);

  try {
      const response = await fetch(`http://localhost:5000/api/complaint?email=${email}`);
      const result = await response.json();

      if (response.ok) {
          setComplaints(result.data); // Set state with user-specific complaints
      } else {
          alert(result.error || 'Failed to fetch complaints');
      }
  } catch (error) {
      console.error('Error fetching complaints:', error);
      alert('An error occurred while fetching complaints.');
  } finally {
      setLoading(false);
  }
};

  useEffect(() => {
    if (userDetails.email) {
      fetchComplaints(); // Fetch permissions only when the user's email is available
    }
  }, [userDetails.email]);
  

//<<<<<<<<<<<<<<<<<----------------------END COMPLAINT CODE----------------------------------------------------------------------------

//----------------------------REQUEST PERMISSION------------------------------------------------------------------------------------------
const handleAddPermission = async () => {
  if (!permissionTitle.trim() || !permissionDescription.trim()) {
    alert("Title, description, and email are required");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/permissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: permissionTitle,
        description: permissionDescription,
        email: userDetails.email || "example@example.com", // Use fallback if email is undefined
      }),
    });

    const result = await response.json();
    if (response.ok) {
      alert("Permission submitted successfully");
      fetchPermissions(); // Refresh permissions
    } else {
      alert(result.error || "Failed to submit permission");
    }
  } catch (error) {
    console.error("Error submitting permission:", error);
    alert("An error occurred while submitting the permission.");
  }
};
  
const fetchPermissions = async () => {
  const email = userDetails.email; // Ensure the logged-in user's email is available
  setLoading(true);

  try {
      const response = await fetch(`http://localhost:5000/api/permission?email=${email}`);
      const result = await response.json();

      if (response.ok) {
          setPermissions(result.data); // Set state with user-specific permissions
      } else {
          alert(result.error || 'Failed to fetch permissions');
      }
  } catch (error) {
      console.error('Error fetching permissions:', error);
      alert('An error occurred while fetching permissions.');
  } finally {
      setLoading(false);
  }
};


  useEffect(() => {
    if (userDetails.email) {
      fetchPermissions(); // Fetch permissions only when the user's email is available
    }
  }, [userDetails.email]);

//-------------------------------------------END REQUEST PERMISSION-----------------------------------------------------------------------------
  
    const handleUpdateSettings = () => {
        if (name && licenseNumber) {
            const newSetting = { key: name, value: licenseNumber };
            setSettings([...settings, newSetting]);
            setName('');
            setLicenseNumber('');
            handleCloseDialog();
        }
    };
 
    useEffect(() => {
        const fetchUserDetails = async () => {
          const token = localStorage.getItem("token"); // Get the token from localStorage
          if (!token) {
            return console.error("No token found");
          }
      
          try {
            const response = await fetch("http://localhost:5000/getUserDetails", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ token }),
            });
      
            const data = await response.json();
      
            if (data.status === "ok") {
              setUserDetails(data.data); // Update state with user details
            } else {
              console.error("Failed to fetch user details:", data.message);
            }
          } catch (error) {
            console.error("Error fetching user details:", error);
          }
        };
      
        fetchUserDetails();
      }, []);

      const handleLogout = () => {
        localStorage.removeItem("token"); // Remove token from localStorage
        window.location.href = "/login"; // Redirect to login page
    };
    

      const renderSettings = () => (
        <Container maxWidth="sm">
            <Paper 
                elevation={3} 
                sx={{
                    padding: 4,
                    borderRadius: '8px',
                    backgroundColor: '#f5f5f5',
                    textAlign: 'center',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
                }}
            >
                <Typography variant="h5" gutterBottom>
                    User Profile
                </Typography>
                <Box 
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Typography variant="body1">
                        <strong>Name:</strong> {userDetails.name }
                    </Typography>
                    <Typography variant="body1">
                        <strong>Email:</strong> {userDetails.email}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Mobile Number:</strong> {userDetails.mobileno}
                    </Typography>
                    {/* <Typography variant="body1">
                        <strong>Renewal Date:</strong> {userDetails.userType}
                    </Typography> */}
                </Box>
            </Paper>
        </Container>
    );
    
    const renderContent = () => {
        switch (currentPage) {
            case 'applyLicense':
                return (
                    <>
                        <Typography variant="h6" align="center" gutterBottom mt={4}>
                            Licenses
                        </Typography>
                        <TableContainer component={Paper} sx={{ borderRadius: '10px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="center">Full Name</TableCell>
                                        <TableCell align="center">License Name</TableCell>
                                        <TableCell align="center">License Number</TableCell>
                                        <TableCell align='center'>Email</TableCell>
                                        <TableCell align="center">Date of Birth</TableCell>
                                        <TableCell align="center">Duration</TableCell>
                                        <TableCell align="center">Nationality</TableCell>
                                        <TableCell align="center">Address</TableCell>
                                        <TableCell align="center">Category</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {licenses.map((license) => (
                                        <TableRow key={license.licenseNumber}>
                                            <TableCell align="center">{license.name}</TableCell>
                                            <TableCell align="center">{license.lname}</TableCell>
                                            <TableCell align="center">{license.licenseNumber}</TableCell>
                                            <TableCell align="center">{license.email}</TableCell>
                                            <TableCell align="center">{license.dateOfBirth}</TableCell>
                                            <TableCell align="center">{license.duration}</TableCell>
                                            <TableCell align="center">{license.nationality}</TableCell>
                                            <TableCell align="center">{license.address}</TableCell>
                                            <TableCell align="center">{license.category}</TableCell>

                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </>
                );

                case 'licenseDetails':
                    return (
                        <>
                            <Typography variant="h6" align="center" gutterBottom mt={4}>
                                Search Licenses by Name (Filtered by Email)
                            </Typography>
                            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
                                <TextField
                                    label="Enter Name"
                                    variant="outlined"
                                    value={searchName}
                                    onChange={(e) => setSearchName(e.target.value)}
                                    sx={{ marginRight: 2 }}
                                />
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={fetchLicensesByNameAndEmail}
                                >
                                    Search
                                </Button>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    justifyContent: 'center',
                                    gap: 2,
                                    maxHeight: '500px', // Adjust height for a scrollable area
                                    overflowY: 'auto',  // Enable vertical scrolling
                                }}
                            >
                                {userLicenses.map((license) => (
                                    <Paper
                                        key={license.licenseNumber}
                                        elevation={3}
                                        sx={{
                                            width: 300,
                                            padding: 2,
                                            borderRadius: '8px',
                                            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
                                            textAlign: 'center',
                                        }}
                                    >
                                        <Typography variant="h6" gutterBottom>
                                            {license.Name} 
                                        </Typography>
                                        <Typography variant="body1">
                                            <strong>License Name:</strong> {license.LName}
                                        </Typography>
                                        <Typography variant="body1">
                                            <strong>License Number:</strong> {license.licenseNumber}
                                        </Typography>
                                        <Typography variant="body1">
                                            <strong>Date of Birth:</strong> {new Date(license.dateOfBirth).toLocaleDateString()}
                                        </Typography>
                                        <Typography variant="body1">
                                            <strong>Duration:</strong> {license.duration}
                                        </Typography>
                                        <Typography variant="body1">
                                            <strong>Nationality:</strong> {license.nationality}
                                        </Typography>
                                        <Typography variant="body1">
                                            <strong>Address:</strong> {license.address}
                                        </Typography>
                                        <Typography variant="body1" color={license.status === "Approved" || license.status === "Renewed" ? "green" : "red"}>
                                        <strong>Status:</strong> {license.status || "Pending"}
                                                      </Typography>


                                    </Paper>
                                ))}
                            </Box>
                        </>
                    );
                
            
                case 'settings':
                    return renderSettings();
                  
                    case 'raiseComplaint':
                        return (
                          <>
                            <Typography variant="h6" align="center" gutterBottom>
                              Raise Complaint
                            </Typography>
                      
                            {/* Button to open the complaint dialog */}
                            <Button
                              variant="contained"
                              color="primary"
                              onClick={() => handleOpenDialog('raiseComplaint')}
                              sx={{ marginBottom: 2 }}
                            >
                              Submit a New Complaint
                            </Button>
                      
                            {/* Complaints Table */}
                            <Typography variant="h6" align="center" gutterBottom>
                              Complaints
                            </Typography>
                            <TableContainer component={Paper}>
                              <Table>
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Title</TableCell>
                                    <TableCell>Description</TableCell>
                                    <TableCell>Email</TableCell>
                                    {/* <TableCell>Category</TableCell> */}
                                   
                                    <TableCell>Created At</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {complaints.map((complaint) => (
                                    <TableRow key={complaint._id}>
                                      <TableCell>{complaint.title}</TableCell>
                                      <TableCell>{complaint.description}</TableCell>
                                      <TableCell>{complaint.email}</TableCell>
                                      {/* <TableCell>{complaint.category}</TableCell> */}
                                     
                                      <TableCell>
                                        {new Date(complaint.createdAt).toLocaleString()}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </>
                        );
                        
                    
                    case 'permissionRequest':
                        return (
                            
                            <>
                            <Typography variant="h6" align="center" gutterBottom>
                              Request Permission
                            </Typography>
                      
                            {/* Button to open the complaint dialog */}
                            <Button
                              variant="contained"
                              color="primary"
                              onClick={() => handleOpenDialog('permissionRequest')}
                              sx={{ marginBottom: 2 }}
                            >
                              Submit a New Request
                            </Button>
                      
                            {/* Complaints Table */}
                            <Typography variant="h6" align="center" gutterBottom>
                              Permissions
                            </Typography>
                            <TableContainer component={Paper}>
                              <Table>
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Title</TableCell>
                                    <TableCell>Description</TableCell>
                                    <TableCell>Email</TableCell>
                                    {/* <TableCell>Category</TableCell> */}
                                    
                                    <TableCell>Created At</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {permissions.map((permission) => (
                                    <TableRow key={permission._id}>
                                      <TableCell>{permission.title}</TableCell>
                                      <TableCell>{permission.description}</TableCell>
                                      <TableCell>{permission.email}</TableCell>
                                      {/* <TableCell>{permission.category}</TableCell> */}
                                      
                                      <TableCell>
                                        {new Date(permission.createdAt).toLocaleString()}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </>
                        
                        )
                        case 'renewLicense':
                                    return (
                                        <>
                                            <Typography variant="h6" align="center" gutterBottom mt={4}>
                                                Renewed Licenses
                                            </Typography>
                                            <TableContainer component={Paper} sx={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
                                                <Table>
                                                    <TableHead>
                                                        <TableRow>
                                                            <TableCell align="center">License Number</TableCell>
                                                            <TableCell align="center">Name</TableCell>
                                                            <TableCell align="center">Duration</TableCell>
                                                            <TableCell align="center">Status</TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {renewalLicenses.map((license) => (
                                                            <TableRow key={license.licenseNumber}>
                                                                <TableCell align="center">{license.licenseNumber}</TableCell>
                                                                <TableCell align="center">{license.name || license.Name}</TableCell>
                                                                <TableCell align="center">{license.duration}</TableCell>
                                                                <TableCell align="center">{license.status || "Pending"}</TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </TableContainer>
                                        </>
                                    );
                             default:
                return (
                    <Typography variant="h4" align="center" mt={4}>
                        Hey there {userDetails.name }!
                    </Typography>
                );
        }
    };

    return (
        <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#f8f9fa' }}>
            <Box
                sx={{
                    width: '250px',
                    backgroundColor: '#1f2b40',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '20px 10px',
                }}
            >
                <Typography variant="h5" gutterBottom sx={{ marginBottom: '40px' }}>
                {userDetails.name } 
                </Typography>
                <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{ marginBottom: '16px', backgroundColor: '#3b4a66' }}
                    onClick={() => {setCurrentPage('applyLicense');
                                     handleOpenDialog('applyLicense');
       }}
                >
                    Apply License
                </Button>
                <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{ marginBottom: '16px', backgroundColor: '#3b4a66' }}
                    onClick={() => {setCurrentPage('renewLicense');
                        handleOpenDialog('renewLicense');
                    }}
                  
                >
                    Renew License
                </Button>

                <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{ marginBottom: '16px', backgroundColor: '#3b4a66' }}
                    onClick={() => setCurrentPage('licenseDetails')}
                >
                    License Details
                </Button>

                <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{ marginBottom: '16px', backgroundColor: '#3b4a66' }}
                    onClick={() => setCurrentPage('raiseComplaint')}
                >
                    Raise Complaint
                </Button>
               
                <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{ marginBottom: '16px', backgroundColor: '#3b4a66' }}
                    onClick={() => setCurrentPage('permissionRequest')}
                >
                    Request Permission
                </Button>
                
                <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{ backgroundColor: '#3b4a66' }}
                    onClick={() => {setCurrentPage('settings');
                    }

                    }
                >
                    Settings
                </Button>
                <Button
    variant="contained"
    color="secondary"
    fullWidth
    sx={{ marginTop: '16px', backgroundColor: '#3b4a66' }} // Add custom styling for Logout button
    onClick={handleLogout}
>
    Logout
</Button>

            </Box>

            <Box sx={{ flex: 1, padding: 4 }}>{renderContent()}</Box>

            <Dialog open={openDialog} onClose={handleCloseDialog} sx={{ borderRadius: '8px' }}>
                <DialogTitle>{
                    dialogType === 'settings' ? 'Update Settings' :
                    dialogType === 'raiseComplaint' ? `Raise Complaint`:
                    dialogType === 'permissionRequest' ?` Request Permission` :
                    dialogType === 'renewLicense' ? 'Renew License' : 'Apply License'
                }</DialogTitle>

                <DialogContent>
                    {dialogType === 'settings' && (
                        <>
                            <TextField
                                margin="dense"
                                label="Key"
                                type="text"
                                fullWidth
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                            <TextField
                                margin="dense"
                                label="Value"
                                type="text"
                                fullWidth
                                value={licenseNumber}
                                onChange={(e) => setLicenseNumber(e.target.value)}
                                required
                            />
                        </>
                     )}
                      {dialogType === 'raiseComplaint' && (
                        <>
                          <TextField
                            label="Complaint Title"
                            fullWidth
                            value={complaintTitle}
                            onChange={(e) => setComplaintTitle(e.target.value)}
                            margin="normal"
                            required
                          />
                          <TextField
                            label="Complaint Description"
                            fullWidth
                            multiline
                            rows={4}
                            value={complaintDescription}
                            onChange={(e) => setComplaintDescription(e.target.value)}
                            margin="normal"
                            required
                          />
                          <TextField
                            label="Email"
                            type="email"
                            fullWidth
                            value={userDetails.email} // Auto-fill email
                            disabled // Disable editing
                            required
                        />
                         
                          {loading && <Typography variant="body2" color="primary">Submitting...</Typography>}
                        </>
                      ) }
                      {dialogType === 'permissionRequest' && (
                        <>
                          <TextField
                            label="Request Permission"
                            fullWidth
                            value={permissionTitle}
                            onChange={(e) => setPermissionTitle(e.target.value)}
                            margin="normal"
                            required
                          />
                          <TextField
                            label="Permission Description"
                            fullWidth
                            multiline
                            rows={4}
                            value={permissionDescription}
                            onChange={(e) => setPermissionDescription(e.target.value)}
                            margin="normal"
                            required
                          />
                          <TextField
                            label="Email"
                            type="email"
                            fullWidth
                            value={userDetails.email} // Auto-fill email
                            disabled // Disable editing
                            required
                        />
                          
                          {loading && <Typography variant="body2" color="primary">Submitting...</Typography>}
                        </>
                      ) }
                      {dialogType === 'applyLicense' &&(
                        <>
                            <TextField
                               margin="dense"
                               label="Full Name"
                               type="text"
                               fullWidth
                               value={name}
                               onChange={(e) => setName(e.target.value)}
                               required
                            />
                            <TextField
                                 margin="dense"
                                 label="License Name"
                                 type="text"
                                fullWidth           
                                value={lname} // Reuse state for simplicity; rename for clarity if needed
                                onChange={(e) => setLName(e.target.value)}
                                required
                            />
                            <TextField
                                margin="dense"
                                label="Email"
                                type="email"
                                fullWidth
                                value={userDetails.email}
                                disabled
                                required
                            />
                            <TextField
                               margin="dense"
                               label="Date of Birth"
                               type="date"
                               fullWidth
                               value={renewalDate}
                               onChange={(e) => setRenewalDate(e.target.value)}
                               InputLabelProps={{
                                   shrink: true,
                               }}
                                required
                                error={
                                    renewalDate && new Date(renewalDate).getFullYear() > 2006
                                }
                                helperText={
                                    renewalDate && new Date(renewalDate).getFullYear() > 2006
                                        ? "User must be above 18 to be elligible for Applying License."
                                        : ""
                                }
                            />
                            <TextField
                                select
                                margin="dense"
                                label="Duration"
                                fullWidth
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                SelectProps={{
                                    native: true,
                                }}
                                required
                                >
                                <option value="">Select Duration</option>
                                <option value="2 months">2 Months</option>
                                <option value="6 months">6 Months</option>
                                <option value="1 year">1 Year</option>
                                <option value="2 years">2 Years</option>
                                <option value="3 years">3 Years</option>
                                </TextField>

                            <TextField
                             margin="dense"
                             label="Nationality"
                             type="text"
                             fullWidth
                             value={description} // Reuse state for simplicity; rename for clarity if needed
                             onChange={(e) => setDescription(e.target.value)}
                             required
                            />
                              <TextField
                                margin="dense"
                                label="Address"
                                type="text"
                                fullWidth
                                multiline
                                rows={2}
                                value={address} // Reuse state for simplicity; rename for clarity if needed
                                onChange={(e) => setAddress(e.target.value)}
                                required 
                               />
                                 <FormControl component="fieldset" margin="normal" sx={{ marginTop: 2 }}>
                            <Typography variant="body1" gutterBottom>
                              Select Category
                            </Typography>
                            <RadioGroup
                              row
                              value={selectedCategory}
                              onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                              <FormControlLabel value="Police" control={<Radio />} label="Police" />
                              <FormControlLabel value="Municipal" control={<Radio />} label="Municipal" />
                            </RadioGroup>
                          </FormControl>
                        </>
                    )}{ dialogType === 'renewLicense' &&(
                        <>
                         <TextField
                            margin="dense"
                            label="License Number"
                            type="text"
                            fullWidth
                            value={licenseNumber}
                            onChange={(e) => setLicenseNumber(e.target.value)}
                            required
                        />
                        <TextField
                            margin="dense"
                            label="Name"
                            type="text"
                            fullWidth
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        
                        <TextField
                                select
                                margin="dense"
                                label="Duration"
                                fullWidth
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                SelectProps={{
                                    native: true,
                                }}
                                required
                                >
                                <option value="">Select Duration</option>
                                <option value="2 months">2 Months</option>
                                <option value="6 months">6 Months</option>
                                <option value="1 year">1 Year</option>
                                <option value="2 years">2 Years</option>
                                <option value="3 years">3 Years</option>
                                </TextField>
                        </>
                    
                )}
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleCloseDialog} color="secondary">
                        Cancel
                    </Button>
                    <Button
                        onClick={
                            dialogType === 'settings' ? handleUpdateSettings :
                            dialogType === 'raiseComplaint' ? handleAddComplaint :
                            dialogType === 'permissionRequest' ? handleAddPermission :
                            dialogType === 'renewLicense' ? handleAddRenewalLicense : handleAddLicense
                        }
                        color="primary"
                    >
                        Add
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default User;
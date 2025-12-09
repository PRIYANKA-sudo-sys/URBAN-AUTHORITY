
// details are

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button, TextField, Box, Avatar, Typography } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const User = () => {
//     const [name, setName] = useState(''); // User name
//     const [age, setAge] = useState(''); // User age
//     const [users, setUsers] = useState([]); // List of users
//     const [selectedUser, setSelectedUser] = useState(null); // Selected user for edit/delete
//     const [openDialog, setOpenDialog] = useState(false); // Add/Edit dialog state
//     const [openDeleteDialog, setOpenDeleteDialog] = useState(false); // Delete confirmation dialog state
//     const [editUserId, setEditUserId] = useState(null);
//     const [isLicensePage, setIsLicensePage] = useState(false);
//     const [submittedApplication, setSubmittedApplication] = useState(null); // To store submitted application details

//     // Fetch users from backend
//     const fetchUsers = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/user');
//             console.log("Fetched users:", response.data.users); // Debugging fetched data
//             setUsers(response.data.users.map((user) => ({ ...user, id: user.id })));
//         } catch (error) {
//             console.error('Error fetching users:', error);
//         }
//     };

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const submitLicenseApplication = async () => {
//         try {
//             const response = await axios.post('http://localhost:3003/user/apply-license', { name, age });
//             if (response.data.message === "License application submitted successfully.") {
//                 alert(response.data.message);
//                 setSubmittedApplication({ name, age }); // Store submitted application details
//                 setIsLicensePage(false); // Go back to the previous page
//             }
//         } catch (error) {
//             if (error.response) {
//                 alert(error.response.data.message || 'An error occurred');
//             } else {
//                 alert('An unexpected error occurred');
//             }
//         }
//     };

//     const handleEdit = (user) => {
//         setName(user.name);
//         setAge(user.age);
//         setSelectedUser(user);
//         setOpenDialog(true);
//     };

//     const handleDelete = (user) => {
//         setSelectedUser(user);
//         setOpenDeleteDialog(true);
//     };

//     const handleApplyLicense = () => {
//         setIsLicensePage(true); // Show license application page
//         setName(''); // Reset form
//         setAge('');
//     };

//    // DATA GRID
//     const columns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'age', headerName: 'Age', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     return (
//         <Box sx={{ display: 'flex' }}>
//             {/* Sidebar */}
//             <Box sx={{ width: '200px', paddingRight: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     fullWidth
//                     sx={{ marginBottom: '16px', marginTop: '100px' }}
//                     onClick={handleApplyLicense}
//                 >
//                     Apply License
//                 </Button>
//             </Box>

//             <Box sx={{ flex: 1, padding: 2 }}>
//                 {isLicensePage ? (
//                     <Box>
//                         <Typography variant="h4" gutterBottom>Apply for License</Typography>
//                         <TextField
//                             margin="dense"
//                             label="Name"
//                             type="text"
//                             fullWidth
//                             value={name}
//                             onChange={(e) => setName(e.target.value)}
//                             required
//                         />
//                         <TextField
//                             margin="dense"
//                             label="Age"
//                             type="number"
//                             fullWidth
//                             value={age}
//                             onChange={(e) => setAge(e.target.value)}
//                             required
//                         />
//                         <Box sx={{ marginTop: 2 }}>
//                             <Button variant="contained" color="primary" onClick={submitLicenseApplication} sx={{ marginRight: 2 }}>
//                                 Submit Application
//                             </Button>
//                             <Button variant="outlined" color="secondary" onClick={() => setIsLicensePage(false)}>
//                                 Cancel
//                             </Button>
//                         </Box>
//                     </Box>
//                 ) : (
//                     <div style={{ height: 400, width: '100%' }}>
//                     <DataGrid rows={users} columns={columns} />
//                     </div>
//                 )}

//                 {/* Display Submitted Application Details */}
//                 {submittedApplication && (
//                     <Box sx={{ marginTop: 4 }}>
//                         <Typography variant="h5">Submitted Application Details</Typography>
//                         <Typography variant="body1">Name: {submittedApplication.name}</Typography>
//                         <Typography variant="body1">Age: {submittedApplication.age}</Typography>
//                     </Box>
//                 )}
//             </Box>
//         </Box>
//     );
// };

// export default User;

//--------------------------------------------------------------------------------------------



// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button, TextField, Box, Typography } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const User = () => {
//     const [name, setName] = useState(''); // User name
//     const [age, setAge] = useState(''); // User age
//     const [users, setUsers] = useState([]); // List of users
//     const [selectedUser, setSelectedUser] = useState(null); // Selected user for edit/delete
//     const [openDialog, setOpenDialog] = useState(false); // Add/Edit dialog state
//     const [openDeleteDialog, setOpenDeleteDialog] = useState(false); // Delete confirmation dialog state
//     const [editUserId, setEditUserId] = useState(null);
//     const [isLicensePage, setIsLicensePage] = useState(false);

//     // Fetch users from backend
//     const fetchUsers = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/user');
//             console.log("Fetched users:", response.data.users); // Debugging fetched data
//             setUsers(response.data.users.map((user) => ({ ...user, id: user.id })));
//         } catch (error) {
//             console.error('Error fetching users:', error);
//         }
//     };

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const submitLicenseApplication = async () => {
//         try {
//             const response = await axios.post('http://localhost:3003/user/apply-license', { name, age });
//             if (response.data.message === "License application submitted successfully.") {
//                 alert(response.data.message);
                
//                 // Add the newly submitted application to the users list
//                 const newUser = { id: users.length + 1, name, age }; // Creating a new user object with an incremented id
//                 setUsers([...users, newUser]); // Add new user to the existing list

//                 setIsLicensePage(false); // Go back to the previous page
//             }
//         } catch (error) {
//             if (error.response) {
//                 alert(error.response.data.message || 'An error occurred');
//             } else {
//                 alert('An unexpected error occurred');
//             }
//         }
//     };

//     const handleEdit = (user) => {
//         setName(user.name);
//         setAge(user.age);
//         setSelectedUser(user);
//         setEditUserId(user.id); // Store the id of the user being edited
//         setOpenDialog(true);
//     };

//     const handleDelete = (user) => {
//         setSelectedUser(user);
//         setOpenDeleteDialog(true);
//     };

//     const handleApplyLicense = () => {
//         setIsLicensePage(true); // Show license application page
//         setName(''); // Reset form
//         setAge('');
//     };

//     // Submit the edited user data
//     const submitEditedUser = async () => {
//         try {
//             // Update user data on the backend (example, adjust to your backend logic)
//             const response = await axios.put(`http://localhost:3003/user/${editUserId}`, { name, age });
//             if (response.data.message === "User updated successfully.") {
//                 alert(response.data.message);
                
//                 // Update the users state with the edited user
//                 setUsers(users.map((user) => user.id === editUserId ? { ...user, name, age } : user));
//                 setOpenDialog(false); // Close the edit dialog
//             }
//         } catch (error) {
//             alert('An error occurred while updating the user.');
//         }
//     };

//     const handleCancelEdit = () => {
//         setOpenDialog(false); // Close the dialog without saving
//     };

//     // DATA GRID columns
//     const columns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'age', headerName: 'Age', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     return (
//         <Box sx={{ display: 'flex' }}>
//             {/* Sidebar */}
//             <Box sx={{ width: '200px', paddingRight: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     fullWidth
//                     sx={{ marginBottom: '16px', marginTop: '100px' }}
//                     onClick={handleApplyLicense}
//                 >
//                     Apply License
//                 </Button>
//             </Box>

//             <Box sx={{ flex: 1, padding: 2 }}>
//                 {isLicensePage ? (
//                     <Box>
//                         <Typography variant="h4" gutterBottom>Apply for License</Typography>
//                         <TextField
//                             margin="dense"
//                             label="Name"
//                             type="text"
//                             fullWidth
//                             value={name}
//                             onChange={(e) => setName(e.target.value)}
//                             required
//                         />
//                         <TextField
//                             margin="dense"
//                             label="Age"
//                             type="number"
//                             fullWidth
//                             value={age}
//                             onChange={(e) => setAge(e.target.value)}
//                             required
//                         />
//                         <Box sx={{ marginTop: 2 }}>
//                             <Button variant="contained" color="primary" onClick={submitLicenseApplication} sx={{ marginRight: 2 }}>
//                                 Submit Application
//                             </Button>
//                             <Button variant="outlined" color="secondary" onClick={() => setIsLicensePage(false)}>
//                                 Cancel
//                             </Button>
//                         </Box>
//                     </Box>
//                 ) : (
//                     <div style={{ height: 400, width: '100%' }}>
//                         <DataGrid rows={users} columns={columns} />
//                     </div>
//                 )}
//             </Box>

//             {/* Edit Dialog */}
//             <Dialog open={openDialog} onClose={handleCancelEdit}>
//                 <DialogTitle>Edit User</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Name"
//                         fullWidth
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Age"
//                         type="number"
//                         fullWidth
//                         value={age}
//                         onChange={(e) => setAge(e.target.value)}
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleCancelEdit} color="secondary">
//                         Cancel
//                     </Button>
//                     <Button onClick={submitEditedUser} color="primary">
//                         Save Changes
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// };

// export default User;


//the apllication will be submitted and details are displayed
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button, TextField, Box, Typography } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const User = () => {
//     const [name, setName] = useState(''); // User name
//     const [age, setAge] = useState(''); // User age
//     const [users, setUsers] = useState([]); // List of users
//     const [selectedUser, setSelectedUser] = useState(null); // Selected user for edit/delete
//     const [openDialog, setOpenDialog] = useState(false); // Add/Edit dialog state
//     const [openDeleteDialog, setOpenDeleteDialog] = useState(false); // Delete confirmation dialog state
//     const [editUserId, setEditUserId] = useState(null);
//     const [isLicensePage, setIsLicensePage] = useState(false);


// const submitLicenseApplication = async () => {
//     try {
//         const response = await axios.post('http://localhost:3003/user/license', { name, age });
//         if (response.data.message === "License application submitted successfully.") {
//             alert(response.data.message);
            
//             // Refresh the users list from the backend after adding a new user
//             fetchUsers();

//             setIsLicensePage(false); // Go back to the previous page
//         }
//     } catch (error) {
//         if (error.response) {
//             alert(error.response.data.message || 'An error occurred');
//         } else {
//             alert('An unexpected error occurred');
//         }
//     }
// };

// // Ensure the backend response structure matches your state update logic
// const fetchUsers = async () => {
//     try {
//         const response = await axios.get('http://localhost:3003/user');
//         console.log("Fetched users:", response.data.users); // Debugging fetched data

//         // Check if the response contains `users` and update state
//         if (response.data && response.data.users) {
//             setUsers(response.data.users.map((user, index) => ({ ...user, id: user.id || index + 1 })));
//         }
//     } catch (error) {
//         console.error('Error fetching users:', error);
//     }
// };

// // Call `fetchUsers` in `useEffect` and after significant user actions
// useEffect(() => {
//     fetchUsers(); // Initial fetch on component mount
// }, []);


//     const handleEdit = (user) => {
//         setName(user.name);
//         setAge(user.age);
//         setSelectedUser(user);
//         setEditUserId(user.id); // Store the id of the user being edited
//         setOpenDialog(true);
//     };

//     const handleDelete = (user) => {
//         setSelectedUser(user);
//         setOpenDeleteDialog(true);
//     };

//     const handleApplyLicense = () => {
//         setIsLicensePage(true); // Show license application page
//         setName(''); // Reset form
//         setAge('');
//     };

//     // Submit the edited user data
   
//     const submitEditedUser = async () => {
//         try {
//             const response = await axios.put(`http://localhost:3003/user/${editUserId}`, { name, age });
            
//             if (response.data.message === "User updated successfully.") {
//                 alert(response.data.message);
                
//                 // Update the users state with the edited user
//                 setUsers(users.map((user) => user.id === editUserId ? { ...user, name, age } : user));
//                 setOpenDialog(false); // Close the dialog
//             }
//         } catch (error) {
//             alert('An error occurred while updating the user.');
//             console.error("Error details:", error); // Log the error for better debugging
//         }
//     };
    
//     const handleCancelEdit = () => {
//         setOpenDialog(false); // Close the dialog without saving
//     };

//     // DATA GRID columns
//     const columns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'age', headerName: 'Age', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     return (
//         <Box sx={{ display: 'flex' }}>
//             <Box sx={{ width: '200px', paddingRight: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                 <Button  variant="contained" color="primary" fullWidth sx={{ marginBottom: '16px', marginTop: '100px' }} onClick={handleApplyLicense} >Apply License</Button>
//             </Box>

//             <Box sx={{ flex: 1, padding: 2 }}>
//                 {isLicensePage ? (
//                     <Box>
//                         <Typography variant="h4" gutterBottom>Apply for License</Typography>
//                         <TextField margin="dense" label="Name" type="text" fullWidth value={name} onChange={(e) => setName(e.target.value)} required/>
//                         <TextField margin="dense" label="Age" type="number"fullWidth value={age} onChange={(e) => setAge(e.target.value)} required/>
//                         <Box sx={{ marginTop: 2 }}>
//                             <Button variant="contained" color="primary" onClick={submitLicenseApplication} sx={{ marginRight: 2 }}>Submit Application</Button>
//                             <Button variant="outlined" color="secondary" onClick={() => setIsLicensePage(false)}>Cancel</Button>
//                         </Box>
//                     </Box>
//                 ) : (
//                     <div style={{ height: 400, width: '100%' }}>
//                         <DataGrid rows={users} columns={columns} />
//                     </div>
//                 )}
//             </Box>

//             {/* Edit Dialog */}
//             <Dialog open={openDialog} onClose={handleCancelEdit}>
//                 <DialogTitle>Edit User</DialogTitle>
//                 <DialogContent>
//                     <TextField margin="dense" label="Name" fullWidth value={name}  onChange={(e) => setName(e.target.value)}/>
//                     <TextField margin="dense" label="Age" type="number" fullWidth value={age} onChange={(e) => setAge(e.target.value)}/>
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleCancelEdit} color="secondary"> Cancel </Button>
//                     <Button onClick={submitEditedUser} color="primary">Save Changes</Button>
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// };

// export default User;  


// //-------------------------------11:50PM APPLY LICENSE  CODE Its BLANKK-------------------------------------------------
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button, TextField, Box, Typography } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const User = () => {
//     const [name, setName] = useState('');
//     const [age, setAge] = useState('');
//     const [users, setUsers] = useState([]);
//     const [selectedUser, setSelectedUser] = useState(null);
//     const [openDialog, setOpenDialog] = useState(false);
//     const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
//     const [editUserId, setEditUserId] = useState(null);
//     const [isLicensePage, setIsLicensePage] = useState(false);

//     const fetchUsers = async () => {
//         try {
//                  const response = await axios.get('http://localhost:3003/user/user');
//                 setUsers(response.data.users.map((user) => ({ ...user, id: user.id })));
//           } 
//         catch (error) {
//              console.error('Error fetching users:', error);
//         }
//     };

//     useEffect(() => {
//         fetchUsers();
//     }, []);
      
   
//     //APPLY LICENSE
//     const handleApplyLicense = () => {
//         setIsLicensePage(true); // Show license application page
//         setName(''); // Reset form
//         setAge('');
//     };

//     //SUBMITTING THE APPLICATION which is shown in backend
//     //     const submitLicenseApplication = async () => {
//     //     try {
//     //         const response = await axios.post('http://localhost:3003/user/apply-license', { name, age });
//     //        // if (response.data.message === "License application submitted successfully.") {
//     //             alert(response.data.message === "License application submitted successfully.");
                
//     //             // Add the newly submitted application to the users list
//     //             const newUser = { id: users.length + 1, name, age }; // Creating a new user object with an incremented id
//     //             setUsers([...users, newUser]); // Add new user to the existing list

//     //             setIsLicensePage(false); // Go back to the previous page
            
//     //     } catch (error) {
//     //         if (error.response) {
//     //             alert(error.response.data.message || 'An error occurred');
//     //         } else {
//     //             alert('An unexpected error occurred');
//     //         }
//     //     }
//     // }


// //WORKING APPLICATION
//     const submitLicenseApplication = async () => {
//         if (!name || !age) {
//             alert('Please fill in all the fields.');
//             return;
//         }
    
//         try {
//             const response = await axios.post('http://localhost:3003/user/apply-license', { name, age });
//             alert(response.data.message); // Display the response message
    
//             if (response.data.message === "License application submitted successfully.") {
//                 // Add the newly submitted application to the users list
//                 const newUser = { id: response.data.newUserId || Date.now(), name, age }; // Use backend ID or fallback
//                 setUsers([...users, newUser]);
    
//                 // Reset the form and return to the previous page
//                 setIsLicensePage(false);
//             }
//         } catch (error) {
//             if (error.response && error.response.data.message) {
//                 alert(error.response.data.message); // Display backend error
//             } else {
//                 alert('An unexpected error occurred.');
//             }
//             console.error('Error submitting license application:', error);
//         }
//     };
    

//     //EDITING THE APPLICATION

//     const handleEdit = (user) => {
//         setName(user.name);
//         setAge(user.age);
//         setSelectedUser(user);
//         setEditUserId(user.id);
//         setOpenDialog(true);
//     };

//     //SAVING THE EDIT

//     const submitEditedUser = async () => {
//         try {
//             const response = await axios.put(`http://localhost:3003/user/${editUserId}`, { name, age });
            
//             if (response.data.message === "User updated successfully.") {
//                 alert(response.data.message);
    
//                 // Update the users state with the edited user
//                 setUsers(users.map((user) => user.id === editUserId ? { ...user, name, age } : user));
//                 setOpenDialog(false); // Close the dialog after saving
//             }
//         } catch (error) {
//             alert('An error occurred while updating the user.');
//             console.error("Error details:", error);
//         }
//     };
    

//  //DELETE ICON

//     const handleDelete = (user) => {
//         setSelectedUser(user);
//         setOpenDeleteDialog(true);
//     };

//     const submitDeleteUser = async () => {
//         try {
//             const response = await axios.delete(`http://localhost:3003/user/${selectedUser.id}`);
//             if (response.data.message === "User deleted successfully") {
//                 alert(response.data.message);
//                 setUsers(users.filter((user) => user.id !== selectedUser.id));
//                 setOpenDeleteDialog(false);
//             }
//         } catch (error) {
//             console.error('Error deleting user:', error);
//             alert('An error occurred while deleting the user.');
//         }
//     };

//     //DATA GRID
//     const columns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'age', headerName: 'Age', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     return (
//         <Box sx={{ display: 'flex' }}>
//             <Box sx={{ width: '200px', paddingRight: '20px', marginBottom: '16px', marginTop: '100px' }}>
//             <Button variant="contained" color="primary" fullWidth onClick={handleApplyLicense}>Apply License</Button>
//             </Box>

//             <Box sx={{ flex: 1, padding: 2 }}>
//                 {isLicensePage ? (
//                     <Box>
//                         <Typography variant="h4" gutterBottom>Apply for License</Typography>
//                         <TextField margin="dense" label="Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} required />
//                         <TextField margin="dense" label="Age" type="number" fullWidth value={age} onChange={(e) => setAge(e.target.value)} required />
//                         <Box sx={{ marginTop: 2 }}>
//                             <Button variant="contained" color="primary" onClick={submitLicenseApplication}>Submit Application</Button>
//                             <Button variant="outlined" color="secondary" onClick={() => setIsLicensePage(false)}>Cancel</Button>
//                         </Box>
//                     </Box>
//                 ) : (
//                     <div style={{ height: 400, width: '100%' }}>
//                         <DataGrid rows={users} columns={columns} />
//                     </div>
//                 )}
//             </Box>

            

//             <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//                 <DialogTitle>Edit User</DialogTitle>
//                 <DialogContent>
//                     <TextField margin="dense" label="Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
//                     <TextField margin="dense" label="Age" type="number" fullWidth value={age} onChange={(e) => setAge(e.target.value)} />
//                 </DialogContent>
//                 <DialogActions>
//                    <Button onClick={() => setOpenDialog(false)} color="secondary">Cancel</Button>
//                    <Button onClick={submitEditedUser} color="primary">Save Changes</Button>
//                 </DialogActions>
//             </Dialog>

//             <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
//                 <DialogTitle>Delete User</DialogTitle>
//                 <DialogContent>
//                     <DialogContentText>Are you sure you want to delete this user?</DialogContentText>
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenDeleteDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={submitDeleteUser} color="primary">Confirm</Button>
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// };

// export default User;



// // //------------------25   DECEMBER------------///
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Box, Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';

// const App = () => {
//   const [users, setUsers] = useState([]);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [name, setName] = useState('');
//   const [age, setAge] = useState('');
//   const [isLicensePage, setIsLicensePage] = useState(false);
//   const [isRenewalPage, setIsRenewalPage] = useState(false);
//   const [isComplaintPage, setIsComplaintPage] = useState(false);
//   const [isSettingsPage, setIsSettingsPage] = useState(false);
//   const [complaintDescription, setComplaintDescription] = useState('');
//   const [newSettings, setNewSettings] = useState({});

//   useEffect(() => {
//     axios.get('http://localhost:5000/users')
//       .then(res => setUsers(res.data.users))
//       .catch(err => console.error('Error fetching users', err));
//   }, []);

//   const handleApplyLicense = () => {
//     if (!name || !age) {
//         return alert("Name and Age are required.");
//     }

//     axios.post('http://localhost:5000/user/license', { name, age })
//         .then((res) => {
//             alert(res.data.message);
//             setIsLicensePage(false);
//             setUsers([...users, res.data.user]);
//         })
//         .catch((err) => {
//             // Print error details to the console for debugging
//             console.error('Error applying for license:', err);
//             alert(err.response ? err.response.data.message : 'An error occurred while applying for the license.');
//         });
// };


//   const handleRenewLicense = () => {
//     if (!selectedUser) return alert('Select a user first');
//     axios.put(`http://localhost:5000/user/renew/${selectedUser._id}`)
//       .then(res => alert(res.data.message))
//       .catch(err => alert('Error renewing license'));
//   };

//   const handleRaiseComplaint = () => {
//     if (!selectedUser) return alert('Select a user first');
//     axios.post(`http://localhost:5000/user/complaint/${selectedUser._id}`, { description: complaintDescription })
//       .then(res => alert(res.data.message))
//       .catch(err => alert('Error raising complaint'));
//   };

//   const handleUpdateSettings = () => {
//     if (!selectedUser) return alert('Select a user first');
//     axios.put(`http://localhost:5000/user/settings/${selectedUser._id}`, { settings: newSettings })
//       .then(res => alert(res.data.message))
//       .catch(err => alert('Error updating settings'));
//   };

//   return (
//     <Box sx={{ padding: 2 }}>
//       <Typography variant="h4">User Management</Typography>
//       <Box>
//         <Button onClick={() => setIsLicensePage(true)} variant="contained" color="primary" sx={{ margin: 1 }}>Apply License</Button>
//         <Button onClick={() => setIsRenewalPage(true)} variant="contained" color="secondary" sx={{ margin: 1 }}>Renew License</Button>
//         <Button onClick={() => setIsComplaintPage(true)} variant="contained" color="warning" sx={{ margin: 1 }}>Raise Complaint</Button>
//         <Button onClick={() => setIsSettingsPage(true)} variant="contained" color="default" sx={{ margin: 1 }}>Settings</Button>
//       </Box>

//       <Box sx={{ marginTop: 2 }}>
//         <Typography variant="h6">Users</Typography>
//         {users.map(user => (
//           <Box key={user._id} sx={{ marginBottom: 2 }}>
//             <Button
//               variant="outlined"
//               onClick={() => setSelectedUser(user)}
//               sx={{ margin: 1 }}
//             >
//               {user.name} (ID: {user._id})
//             </Button>
//           </Box>
//         ))}
//       </Box>

//       {/* Apply License Dialog */}
//       <Dialog open={isLicensePage} onClose={() => setIsLicensePage(false)}>
//         <DialogTitle>Apply for License</DialogTitle>
//         <DialogContent>
//           <TextField label="Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
//           <TextField label="Age" type="number" fullWidth value={age} onChange={(e) => setAge(e.target.value)} sx={{ marginTop: 2 }} />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setIsLicensePage(false)} color="secondary">Cancel</Button>
//           <Button onClick={handleApplyLicense} color="primary">Apply</Button>
//         </DialogActions>
//       </Dialog>

//       {/* Renew License Dialog */}
//       <Dialog open={isRenewalPage} onClose={() => setIsRenewalPage(false)}>
//         <DialogTitle>Renew License</DialogTitle>
//         <DialogActions>
//           <Button onClick={handleRenewLicense} color="primary">Renew</Button>
//           <Button onClick={() => setIsRenewalPage(false)} color="secondary">Cancel</Button>
//         </DialogActions>
//       </Dialog>

//       {/* Raise Complaint Dialog */}
//       <Dialog open={isComplaintPage} onClose={() => setIsComplaintPage(false)}>
//         <DialogTitle>Raise Complaint</DialogTitle>
//         <DialogContent>
//           <TextField
//             label="Complaint Description"
//             fullWidth
//             value={complaintDescription}
//             onChange={(e) => setComplaintDescription(e.target.value)}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleRaiseComplaint} color="primary">Submit Complaint</Button>
//           <Button onClick={() => setIsComplaintPage(false)} color="secondary">Cancel</Button>
//         </DialogActions>
//       </Dialog>

//       {/* Settings Dialog */}
//       <Dialog open={isSettingsPage} onClose={() => setIsSettingsPage(false)}>
//         <DialogTitle>Update Settings</DialogTitle>
//         <DialogContent>
//           <TextField
//             label="Setting Key"
//             fullWidth
//             value={newSettings.key || ''}
//             onChange={(e) => setNewSettings({ ...newSettings, key: e.target.value })}
//           />
//           <TextField
//             label="Setting Value"
//             fullWidth
//             value={newSettings.value || ''}
//             onChange={(e) => setNewSettings({ ...newSettings, value: e.target.value })}
//             sx={{ marginTop: 2 }}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleUpdateSettings} color="primary">Save</Button>
//           <Button onClick={() => setIsSettingsPage(false)} color="secondary">Cancel</Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default App;
//---------------------------------------------------------------------------------------------------------------------------------------
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button, TextField, Box, Typography } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const User = () => {
//   const [name, setName] = useState('');
//   const [age, setAge] = useState('');
//   const [users, setUsers] = useState([]);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
//   const [currentPage, setCurrentPage] = useState(''); // To track the current page

//   const columns = [
//     { field: 'id', headerName: 'ID', width: 70 },
//     { field: 'name', headerName: 'Name', width: 130 },
//     { field: 'age', headerName: 'Age', width: 130 },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 100,
//       renderCell: (params) => (
//         <>
//           <IconButton onClick={() => handleEdit(params.row)}>
//             <EditIcon />
//           </IconButton>
//           <IconButton onClick={() => handleDelete(params.row)}>
//             <DeleteIcon />
//           </IconButton>
//         </>
//       ),
//     },
//   ];

//   const handleEdit = (user) => {
//     setName(user.name);
//     setAge(user.age);
//     setSelectedUser(user);
//     setOpenDialog(true);
//   };

//   const handleDelete = (user) => {
//     setSelectedUser(user);
//     setOpenDeleteDialog(true);
//   };

//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get('http://localhost:3003/user');
//       setUsers(response.data.data.map((user, index) => ({ ...user, id: index + 1 })));
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleSubmit = async () => {
//     if (selectedUser) {
//       await handleUpdate();
//     } else {
//       await handleAdd();
//     }
//     setOpenDialog(false);
//     setName('');
//     setAge('');
//     setSelectedUser(null);
//   };

//   const handleAdd = async () => {
//     try {
//       await axios.post('http://localhost:3003/user/add', { name, age });
//       fetchUsers();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleUpdate = async () => {
//     try {
//       await axios.put(`http://localhost:3003/user/update/${selectedUser._id}`, { name, age });
//       fetchUsers();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const confirmDelete = async () => {
//     try {
//       await axios.delete(`http://localhost:3003/user/delete/${selectedUser._id}`);
//       fetchUsers();
//       setOpenDeleteDialog(false);
//       setSelectedUser(null);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const renderPageContent = () => {
//     switch (currentPage) {
//       case 'applyLicense':
//         return (
//           <Box>
//             <Typography variant="h4">Apply for License</Typography>
//             <TextField
//               margin="dense"
//               label="Name"
//               type="text"
//               fullWidth
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//             <TextField
//               margin="dense"
//               label="Age"
//               type="number"
//               fullWidth
//               value={age}
//               onChange={(e) => setAge(e.target.value)}
//             />
//             <Box sx={{ marginTop: 2 }}>
//               <Button variant="contained" color="primary" onClick={() => alert('License Applied')}>
//                 Submit Application
//               </Button>
//               <Button variant="outlined" color="secondary" onClick={() => setCurrentPage('')}>
//                 Cancel
//               </Button>
//             </Box>
//           </Box>
//         );
//       case 'renewLicense':
//         return (
//           <Box>
//             <Typography variant="h4">Renew License</Typography>
//             <Button variant="contained" color="primary" onClick={() => alert('License Renewed')}>
//               Renew License
//             </Button>
//             <Button variant="outlined" color="secondary" onClick={() => setCurrentPage('')}>
//               Cancel
//             </Button>
//           </Box>
//         );
//       case 'raiseComplaint':
//         return (
//           <Box>
//             <Typography variant="h4">Raise a Complaint</Typography>
//             <TextField
//               margin="dense"
//               label="Complaint Description"
//               type="text"
//               fullWidth
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//             <Box sx={{ marginTop: 2 }}>
//               <Button variant="contained" color="primary" onClick={() => alert('Complaint Raised')}>
//                 Submit Complaint
//               </Button>
//               <Button variant="outlined" color="secondary" onClick={() => setCurrentPage('')}>
//                 Cancel
//               </Button>
//             </Box>
//           </Box>
//         );
//       case 'permissionRequest':
//         return (
//           <Box>
//             <Typography variant="h4">Permission Request</Typography>
//             <Button variant="contained" color="primary" onClick={() => alert('Permission Requested')}>
//               Submit Request
//             </Button>
//             <Button variant="outlined" color="secondary" onClick={() => setCurrentPage('')}>
//               Cancel
//             </Button>
//           </Box>
//         );
//       case 'settings':
//         return (
//           <Box>
//             <Typography variant="h4">Settings</Typography>
//             <Button variant="contained" color="primary" onClick={() => alert('Settings Updated')}>
//               Update Settings
//             </Button>
//             <Button variant="outlined" color="secondary" onClick={() => setCurrentPage('')}>
//               Cancel
//             </Button>
//           </Box>
//         );
//       default:
//         return (
//           <div style={{ height: 400, width: '100%' }}>
//             <DataGrid rows={users} columns={columns} />
//           </div>
//         );
//     }
//   };

//   return (
//     <div style={{ display: 'flex' }}>
//       {/* Sidebar with Buttons */}
//       <Box sx={{ width: '200px', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginTop: '100px' }}>
//         <Button variant="contained" color="primary" fullWidth sx={{ marginBottom: '16px' }} onClick={() => setCurrentPage('applyLicense')}>
//           APPLY LICENSE
//         </Button>
//         <Button variant="contained" color="primary" fullWidth sx={{ marginBottom: '16px' }} onClick={() => setCurrentPage('renewLicense')}>
//           RENEW LICENSE
//         </Button>
//         <Button variant="contained" color="primary" fullWidth sx={{ marginBottom: '16px' }} onClick={() => setCurrentPage('raiseComplaint')}>
//           RAISE COMPLAINT
//         </Button>
//         <Button variant="contained" color="primary" fullWidth sx={{ marginBottom: '16px' }} onClick={() => setCurrentPage('permissionRequest')}>
//           PERMISSION REQUEST
//         </Button>
//         <Button variant="contained" color="primary" fullWidth sx={{ marginBottom: '16px' }} onClick={() => setCurrentPage('settings')}>
//           SETTINGS
//         </Button>
//       </Box>

//       {/* Main Content Area */}
//       <Box sx={{ flex: 1, padding: 2 }}>
//         {renderPageContent()}
//       </Box>

//       {/* Dialog for Add/Edit User */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//         <DialogTitle>{selectedUser ? 'Update User' : 'Add User'}</DialogTitle>
//         <DialogContent>
//           <TextField margin="dense" label="Name" type="text" fullWidth value={name} onChange={(e) => setName(e.target.value)} required />
//           <TextField margin="dense" label="Age" type="text" fullWidth value={age} onChange={(e) => setAge(e.target.value)} required />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenDialog(false)} color="secondary">
//             Cancel
//           </Button>
//           <Button onClick={handleSubmit} color="primary">
//             {selectedUser ? 'Update' : 'Add'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Dialog for Delete Confirmation */}
//       <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
//         <DialogTitle>Confirm Delete</DialogTitle>
//         <DialogContent>
//           <DialogContentText>
//             Are you sure you want to delete {selectedUser?.name}?
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenDeleteDialog(false)} color="secondary">
//             Cancel
//           </Button>
//           <Button onClick={confirmDelete} color="primary">
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </div>
//   );
// };

// export default User;

//-----------------------------------------new USERRR----------------------
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, 
//     DialogTitle, Button, TextField, Typography } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import SendIcon from '@mui/icons-material/Send';

// const User = () => {
//     const [name, setName] = useState('');
//     const [age, setAge] = useState('');
//     const [phoneNumber, setPhoneNumber] = useState('');
//     const [users, setUsers] = useState([]);
//     const [selectedUser, setSelectedUser] = useState(null);
//     const [openDialog, setOpenDialog] = useState(false);
//     const [currentPage, setCurrentPage] = useState('home');

//     const fetchUsers = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/user');
//             setUsers(response.data.users.map((user) => ({
//                 ...user,
//                 id: user._id,
//             })));
//         } catch (error) {
//             console.error('Error fetching users:', error);
//         }
//     };

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const handleSave = async () => {
//         if (currentPage === 'applyLicense') {
//             console.log('Submitting License Application:', { name, age, phoneNumber });
//             try {
//                 const response = await axios.post('http://localhost:3003/user/add', { name, age, phoneNumber });
//                 console.log('Server Response:', response.data);
//                 setUsers((prevUsers) => [...prevUsers, { ...response.data, id: response.data.id }]);
//                 setName('');
//                 setAge('');
//                 setPhoneNumber('');
//                 alert('License application submitted successfully!');
//             } catch (error) {
//                 console.error('Error submitting license application:', error.response?.data || error.message);
//                 alert('Failed to submit license application. Please try again.');
//             }
//         } else if (selectedUser) {
//             try {
//                 await axios.put(`http://localhost:3003/user/update/${selectedUser.id}`, { name, age, phoneNumber });
//                 setUsers((prevUsers) => prevUsers.map((user) => 
//                     user.id === selectedUser.id ? { ...user, name, age, phoneNumber } : user
//                 ));
//             } catch (error) {
//                 console.error('Error updating user:', error);
//             }
//         }
//         setOpenDialog(false);
//     };

//     const renderContent = () => {
//         switch (currentPage) {
//             case 'applyLicense':
//                 return (
//                     <>
//                         <Typography variant="h4" gutterBottom>Apply License</Typography>
//                         <TextField
//                             margin="dense"
//                             label="Name"
//                             type="text"
//                             fullWidth
//                             value={name}
//                             onChange={(e) => setName(e.target.value)}
//                             required
//                         />
//                         <TextField
//                             margin="dense"
//                             label="Age"
//                             type="number"
//                             fullWidth
//                             value={age}
//                             onChange={(e) => setAge(e.target.value)}
//                             required
//                         />
//                         <TextField
//                             margin="dense"
//                             label="Phone Number"
//                             type="text"
//                             fullWidth
//                             value={phoneNumber}
//                             onChange={(e) => setPhoneNumber(e.target.value)}
//                             required
//                         />
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={handleSave}
//                             style={{ marginTop: '10px' }}
//                         >
//                             Submit License Application
//                         </Button>
//                     </>
//                 );
//             case 'renewLicense':
//                 return (
//                     <>
//                         <Typography variant="h4" gutterBottom>Renew License</Typography>
//                         <TextField
//                             margin="dense"
//                             label="License ID"
//                             type="text"
//                             fullWidth
//                             required
//                         />
//                         <TextField
//                             margin="dense"
//                             label="Renewal Period (in years)"
//                             type="number"
//                             fullWidth
//                             required
//                         />
//                         <Button variant="contained" color="primary" style={{ marginTop: '10px' }}>Renew License</Button>
//                     </>
//                 );
//             case 'raiseComplaint':
//                 return (
//                     <>
//                         <Typography variant="h4" gutterBottom>Raise Complaint</Typography>
//                         <TextField
//                             margin="dense"
//                             label="Complaint Title"
//                             type="text"
//                             fullWidth
//                             required
//                         />
//                         <TextField
//                             margin="dense"
//                             label="Description"
//                             type="text"
//                             fullWidth
//                             multiline
//                             rows={4}
//                             required
//                         />
//                         <Button variant="contained" color="primary" style={{ marginTop: '10px' }}>Submit Complaint</Button>
//                     </>
//                 );
//             case 'settings':
//                 return (
//                     <>
//                         <Typography variant="h4" gutterBottom>User Settings</Typography>
//                         <div>
//                             <Typography variant="body1">Name: {name || "Not Set"}</Typography>
//                             <Typography variant="body1">Age: {age || "Not Set"}</Typography>
//                             <Typography variant="body1">Phone Number: {phoneNumber || "Not Set"}</Typography>
//                         </div>
//                     </>
//                 );
//             default:
//                 return <Typography variant="h4">Hey there!</Typography>;
//         }
//     };

//     const columns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'age', headerName: 'Age', width: 90 },
//         { field: 'phoneNumber', headerName: 'Phone Number', width: 150 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 180,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     const handleEdit = (user) => {
//         setName(user.name);
//         setAge(user.age);
//         setPhoneNumber(user.phoneNumber);
//         setSelectedUser(user);
//         setOpenDialog(true);
//     };

//     const handleDelete = async (user) => {
//         try {
//             await axios.delete(`http://localhost:3003/user/delete/${user.id}`);
//             setUsers((prevUsers) => prevUsers.filter((u) => u.id !== user.id));
//         } catch (error) {
//             console.error('Error deleting user:', error);
//         }
//     };

//     return (
//         <div style={{ display: 'flex', padding: '20px' }}>
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginRight: '20px', alignItems: 'flex-start' }}>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() => setCurrentPage('applyLicense')}
//                     style={{ width: '200px' }}
//                 >
//                     Apply License
//                 </Button>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() => setCurrentPage('renewLicense')}
//                     style={{ width: '200px' }}
//                 >
//                     Renew License
//                 </Button>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() => setCurrentPage('raiseComplaint')}
//                     style={{ width: '200px' }}
//                 >
//                     Raise Complaint
//                 </Button>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() => setCurrentPage('settings')}
//                     style={{ width: '200px' }}
//                 >
//                     Settings
//                 </Button>
//             </div>

//             <div style={{ flexGrow: 1, padding: '20px' }}>
//                 {renderContent()}
//             </div>

//             <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//                 <DialogTitle>Update User</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Name"
//                         type="text"
//                         fullWidth
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                         required
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Age"
//                         type="number"
//                         fullWidth
//                         value={age}
//                         onChange={(e) => setAge(e.target.value)}
//                         required
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Phone Number"
//                         type="text"
//                         fullWidth
//                         value={phoneNumber}
//                         onChange={(e) => setPhoneNumber(e.target.value)}
//                         required
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenDialog(false)} color="secondary">
//                         Cancel
//                     </Button>
//                     <Button onClick={handleSave} color="primary">
//                         Save
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </div>
//     );
// };

// export default User;

//--------------------------------------PERFECTTT CODEEE------------------------------------------------
// import React, { useState } from 'react';
// import {
//     Dialog,
//     DialogActions,
//     DialogContent,
//     DialogTitle,
//     Button,
//     Container,
//     TextField,
//     Box,
//     Typography,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Paper,
//     Grid,
// } from '@mui/material';

// const User = () => {
//     const [name, setName] = useState('');
//     const [licenseNumber, setLicenseNumber] = useState('');
//     const [renewalDate, setRenewalDate] = useState('');
//     const [description, setDescription] = useState('');
//     const [requests, setRequests] = useState([]);
//     const [complaints, setComplaints] = useState([]);
//     const [licenses, setLicenses] = useState([]);
//     const [renewalLicenses, setRenewalLicenses] = useState([]);
//     const [settings, setSettings] = useState([]);
//     const [openDialog, setOpenDialog] = useState(false);
//     const [dialogType, setDialogType] = useState('');
//     const [currentPage, setCurrentPage] = useState('home');

//     const handleOpenDialog = (type) => {
//         setName('');
//         setLicenseNumber('');
//         setRenewalDate('');
//         setDescription('');
//         setDialogType(type);
//         setOpenDialog(true);
//     };

//     const handleCloseDialog = () => {
//         setOpenDialog(false);
//     };

//     const handleAddLicense = () => {
//         if (name && licenseNumber && renewalDate) {
//             const newLicense = {
//                 id: licenses.length + 1,
//                 name,
//                 licenseNumber,
//                 renewalDate,
//             };
//             setLicenses([...licenses, newLicense]);
//             handleCloseDialog();
//         }
//     };

//     const handleAddRenewalLicense = () => {
//         if (name && licenseNumber && renewalDate) {
//             const newRenewalLicense = {
//                 id: renewalLicenses.length + 1,
//                 name,
//                 licenseNumber,
//                 renewalDate,
//             };
//             setRenewalLicenses([...renewalLicenses, newRenewalLicense]);
//             handleCloseDialog();
//         }
//     };

//     const handleAddComplaint = () => {
//         if (name && description) {
//             const newComplaint = {
//                 id: complaints.length + 1,
//                 name,
//                 description,
//             };
//             setComplaints([...complaints, newComplaint]);
//             handleCloseDialog();
//         }
//     };

//     const handleAddRequest = () => {
//         if (name && description) {
//             const newRequest = {
//                 id: requests.length + 1,
//                 name,
//                 description,
//             };
//             setRequests([...requests, newRequest]);
//             handleCloseDialog();
//         }
//     };

//     const handleUpdateSettings = () => {
//         if (name && licenseNumber) {
//             const newSetting = { key: name, value: licenseNumber };
//             setSettings([...settings, newSetting]);
//             setName('');
//             setLicenseNumber('');
//             handleCloseDialog();
//         }
//     };

//     const renderContent = () => {
//         switch (currentPage) {
//             case 'applyLicense':
//                 return (
//                     <>
//                         <Typography variant="h6" align="center" gutterBottom mt={4}>
//                             Licenses
//                         </Typography>
//                         <TableContainer component={Paper}>
//                             <Table>
//                                 <TableHead>
//                                     <TableRow>
//                                         <TableCell align="center">ID</TableCell>
//                                         <TableCell align="center">Name</TableCell>
//                                         <TableCell align="center">License Number</TableCell>
//                                         <TableCell align="center">Renewal Date</TableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {licenses.map((license) => (
//                                         <TableRow key={license.id}>
//                                             <TableCell align="center">{license.id}</TableCell>
//                                             <TableCell align="center">{license.name}</TableCell>
//                                             <TableCell align="center">{license.licenseNumber}</TableCell>
//                                             <TableCell align="center">{license.renewalDate}</TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     </>
//                 );
//             case 'renewLicense':
//                 return (
//                     <>
//                         <Typography variant="h6" align="center" gutterBottom mt={4}>
//                             Renewal Licenses
//                         </Typography>
//                         <TableContainer component={Paper}>
//                             <Table>
//                                 <TableHead>
//                                     <TableRow>
//                                         <TableCell align="center">ID</TableCell>
//                                         <TableCell align="center">Name</TableCell>
//                                         <TableCell align="center">License Number</TableCell>
//                                         <TableCell align="center">Renewal Date</TableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {renewalLicenses.map((renewal) => (
//                                         <TableRow key={renewal.id}>
//                                             <TableCell align="center">{renewal.id}</TableCell>
//                                             <TableCell align="center">{renewal.name}</TableCell>
//                                             <TableCell align="center">{renewal.licenseNumber}</TableCell>
//                                             <TableCell align="center">{renewal.renewalDate}</TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     </>
//                 );
//             case 'raiseComplaint':
//                 return (
//                     <>
//                         <Typography variant="h6" align="center" gutterBottom mt={4}>
//                             Complaints
//                         </Typography>
//                         <TableContainer component={Paper}>
//                             <Table>
//                                 <TableHead>
//                                     <TableRow>
//                                         <TableCell align="center">ID</TableCell>
//                                         <TableCell align="center">Name</TableCell>
//                                         <TableCell align="center">Description</TableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {complaints.map((complaint) => (
//                                         <TableRow key={complaint.id}>
//                                             <TableCell align="center">{complaint.id}</TableCell>
//                                             <TableCell align="center">{complaint.name}</TableCell>
//                                             <TableCell align="center">{complaint.description}</TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     </>
//                 );
//             case 'permissionRequest':
//                 return (
//                     <>
//                         <Typography variant="h6" align="center" gutterBottom mt={4}>
//                             Permission Requests
//                         </Typography>
//                         <TableContainer component={Paper}>
//                             <Table>
//                                 <TableHead>
//                                     <TableRow>
//                                         <TableCell align="center">ID</TableCell>
//                                         <TableCell align="center">Name</TableCell>
//                                         <TableCell align="center">Description</TableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {requests.map((request) => (
//                                         <TableRow key={request.id}>
//                                             <TableCell align="center">{request.id}</TableCell>
//                                             <TableCell align="center">{request.name}</TableCell>
//                                             <TableCell align="center">{request.description}</TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     </>
//                 );
//             case 'settings':
//                 return (
//                     <>
//                         <Typography variant="h6" align="center" gutterBottom mt={4}>
//                             Settings
//                         </Typography>
//                         <TableContainer component={Paper}>
//                             <Table>
//                                 <TableHead>
//                                     <TableRow>
//                                         <TableCell align="center">Key</TableCell>
//                                         <TableCell align="center">Value</TableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {settings.map((setting, index) => (
//                                         <TableRow key={index}>
//                                             <TableCell align="center">{setting.key}</TableCell>
//                                             <TableCell align="center">{setting.value}</TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     </>
//                 );
//             default:
//                 return (
//                     <Typography variant="h4" align="center" mt={4}>
//                         Hey there!
//                     </Typography>
//                 );
//         }
//     };

//     return (
//         <Box sx={{ padding: 4, height: '100vh', overflow: 'auto' }}>
//             <Grid container spacing={4}>
//                 <Grid item xs={12} md={3}>
//                     <Box display="flex" flexDirection="column" alignItems="flex-start" gap={2}>
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={() => {setCurrentPage('applyLicense');
//                                              handleOpenDialog('applyLicense');
//                             }}
                           
//                             style={{ width: '200px' }}
//                         >
//                             Apply License
//                         </Button>
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={() => {setCurrentPage('renewLicense');
//                                 handleOpenDialog('renewLicense');
//                             }}
//                             style={{ width: '200px' }}
//                         >
//                             Renew License
//                         </Button>
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={() => {setCurrentPage('raiseComplaint');
//                                 handleOpenDialog('raiseComplaint');
//                             }

//                             }
//                             style={{ width: '200px' }}
//                         >
//                             Raise Complaint
//                         </Button>
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={() => {setCurrentPage('permissionRequest');
//                                 handleOpenDialog('permissionRequest');
//                             }
                                
//                             }
//                             style={{ width: '200px' }}
//                         >
//                             Request Permission
//                         </Button>
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={() => {setCurrentPage('settings');
//                                 handleOpenDialog('settings');
//                             }
//                             }

//                             style={{ width: '200px' }}
//                         >
//                             Settings
//                         </Button>
//                     </Box>
//                 </Grid>

//                 <Grid item xs={12} md={9}>
//                     {renderContent()}
//                 </Grid>
//             </Grid>

//             <Dialog open={openDialog} onClose={handleCloseDialog}>
//                 <DialogTitle>{
//                     dialogType === 'settings' ? 'Update Settings' :
//                     dialogType === 'raiseComplaint' ? 'Raise Complaint' :
//                     dialogType === 'permissionRequest' ? 'Request Permission' :
//                     dialogType === 'renewLicense' ? 'Renew License' : 'Apply License'
//                 }</DialogTitle>
//                 <DialogContent>
//                     {dialogType === 'settings' ? (
//                         <>
//                             <TextField
//                                 margin="dense"
//                                 label="Key"
//                                 type="text"
//                                 fullWidth
//                                 value={name}
//                                 onChange={(e) => setName(e.target.value)}
//                                 required
//                             />
//                             <TextField
//                                 margin="dense"
//                                 label="Value"
//                                 type="text"
//                                 fullWidth
//                                 value={licenseNumber}
//                                 onChange={(e) => setLicenseNumber(e.target.value)}
//                                 required
//                             />
//                         </>
//                     ) : dialogType === 'raiseComplaint' || dialogType === 'permissionRequest' ? (
//                         <>
//                             <TextField
//                                 margin="dense"
//                                 label="Name"
//                                 type="text"
//                                 fullWidth
//                                 value={name}
//                                 onChange={(e) => setName(e.target.value)}
//                                 required
//                             />
//                             <TextField
//                                 margin="dense"
//                                 label="Description"
//                                 type="text"
//                                 fullWidth
//                                 multiline
//                                 rows={4}
//                                 value={description}
//                                 onChange={(e) => setDescription(e.target.value)}
//                                 required
//                             />
//                         </>
//                     ) : (
//                         <>
//                             <TextField
//                                 margin="dense"
//                                 label="Name"
//                                 type="text"
//                                 fullWidth
//                                 value={name}
//                                 onChange={(e) => setName(e.target.value)}
//                                 required
//                             />
//                             <TextField
//                                 margin="dense"
//                                 label="License Number"
//                                 type="text"
//                                 fullWidth
//                                 value={licenseNumber}
//                                 onChange={(e) => setLicenseNumber(e.target.value)}
//                                 required
//                             />
//                             <TextField
//                                 margin="dense"
//                                 label="Renewal Date"
//                                 type="date"
//                                 fullWidth
//                                 value={renewalDate}
//                                 onChange={(e) => setRenewalDate(e.target.value)}
//                                 InputLabelProps={{
//                                     shrink: true,
//                                 }}
//                                 required
//                             />
//                         </>
//                     )}
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleCloseDialog} color="secondary">
//                         Cancel
//                     </Button>
//                     <Button
//                         onClick={
//                             dialogType === 'settings' ? handleUpdateSettings :
//                             dialogType === 'raiseComplaint' ? handleAddComplaint :
//                             dialogType === 'permissionRequest' ? handleAddRequest :
//                             dialogType === 'renewLicense' ? handleAddRenewalLicense : handleAddLicense
//                         }
//                         color="primary"
//                     >
//                         Add
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// };

// export default User;





//------------------------------------------------------------1:00 AM FINAL USER CODEEE--------------------------------------------------------------------------
import React, { useState } from 'react';
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Button,
    Container,
    TextField,
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Grid,
} from '@mui/material';

const User = () => {
    const [name, setName] = useState('');
    const [licenseNumber, setLicenseNumber] = useState('');
    const [renewalDate, setRenewalDate] = useState('');
    const [description, setDescription] = useState('');
    const [requests, setRequests] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [licenses, setLicenses] = useState([]);
    const [renewalLicenses, setRenewalLicenses] = useState([]);
    const [settings, setSettings] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [dialogType, setDialogType] = useState('');
    const [currentPage, setCurrentPage] = useState('home');

    const handleOpenDialog = (type) => {
        setName('');
        setLicenseNumber('');
        setRenewalDate('');
        setDescription('');
        setDialogType(type);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleAddLicense = () => {
        if (name && licenseNumber && renewalDate) {
            const newLicense = {
                id: licenses.length + 1,
                name,
                licenseNumber,
                renewalDate,
            };
            setLicenses([...licenses, newLicense]);
            handleCloseDialog();
        }
    };

    const handleAddRenewalLicense = () => {
        if (name && licenseNumber && renewalDate) {
            const newRenewalLicense = {
                id: renewalLicenses.length + 1,
                name,
                licenseNumber,
                renewalDate,
            };
            setRenewalLicenses([...renewalLicenses, newRenewalLicense]);
            handleCloseDialog();
        }
    };

    const handleAddComplaint = () => {
        if (name && description) {
            const newComplaint = {
                id: complaints.length + 1,
                name,
                description,
            };
            setComplaints([...complaints, newComplaint]);
            handleCloseDialog();
        }
    };

    const handleAddRequest = () => {
        if (name && description) {
            const newRequest = {
                id: requests.length + 1,
                name,
                description,
            };
            setRequests([...requests, newRequest]);
            handleCloseDialog();
        }
    };

    const handleUpdateSettings = () => {
        if (name && licenseNumber) {
            const newSetting = { key: name, value: licenseNumber };
            setSettings([...settings, newSetting]);
            setName('');
            setLicenseNumber('');
            handleCloseDialog();
        }
    };

    const renderContent = () => {
        switch (currentPage) {
            case 'applyLicense':
                return (
                    <>
                        <Typography variant="h6" align="center" gutterBottom mt={4}>
                            Licenses
                        </Typography>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="center">ID</TableCell>
                                        <TableCell align="center">Name</TableCell>
                                        <TableCell align="center">License Number</TableCell>
                                        <TableCell align="center">Renewal Date</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {licenses.map((license) => (
                                        <TableRow key={license.id}>
                                            <TableCell align="center">{license.id}</TableCell>
                                            <TableCell align="center">{license.name}</TableCell>
                                            <TableCell align="center">{license.licenseNumber}</TableCell>
                                            <TableCell align="center">{license.renewalDate}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </>
                );
            case 'renewLicense':
                return (
                    <>
                        <Typography variant="h6" align="center" gutterBottom mt={4}>
                            Renewal Licenses
                        </Typography>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="center">ID</TableCell>
                                        <TableCell align="center">Name</TableCell>
                                        <TableCell align="center">License Number</TableCell>
                                        <TableCell align="center">Renewal Date</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {renewalLicenses.map((renewal) => (
                                        <TableRow key={renewal.id}>
                                            <TableCell align="center">{renewal.id}</TableCell>
                                            <TableCell align="center">{renewal.name}</TableCell>
                                            <TableCell align="center">{renewal.licenseNumber}</TableCell>
                                            <TableCell align="center">{renewal.renewalDate}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </>
                );
            case 'raiseComplaint':
                return (
                    <>
                        <Typography variant="h6" align="center" gutterBottom mt={4}>
                            Complaints
                        </Typography>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="center">ID</TableCell>
                                        <TableCell align="center">Name</TableCell>
                                        <TableCell align="center">Description</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {complaints.map((complaint) => (
                                        <TableRow key={complaint.id}>
                                            <TableCell align="center">{complaint.id}</TableCell>
                                            <TableCell align="center">{complaint.name}</TableCell>
                                            <TableCell align="center">{complaint.description}</TableCell>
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
                        <Typography variant="h6" align="center" gutterBottom mt={4}>
                            Permission Requests
                        </Typography>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="center">ID</TableCell>
                                        <TableCell align="center">Name</TableCell>
                                        <TableCell align="center">Description</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {requests.map((request) => (
                                        <TableRow key={request.id}>
                                            <TableCell align="center">{request.id}</TableCell>
                                            <TableCell align="center">{request.name}</TableCell>
                                            <TableCell align="center">{request.description}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </>
                );
            case 'settings':
                return (
                    <>
                        <Typography variant="h6" align="center" gutterBottom mt={4}>
                            User Details
                        </Typography>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="center">ID</TableCell>
                                        <TableCell align="center">NAME</TableCell>
                                        <TableCell align="center">ACTIONS</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {settings.map((setting, index) => (
                                        <TableRow key={index}>
                                            <TableCell align="center">{setting.key}</TableCell>
                                            <TableCell align="center">{setting.value}</TableCell>
                                            <TableCell align="center">
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="small"
                                                    onClick={() => {
                                                        setName(setting.key);
                                                        setLicenseNumber(setting.value);
                                                        handleOpenDialog('updateSetting');
                                                    }}
                                                >
                                                    Update
                                                </Button>
                                            </TableCell>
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
                        Hey there!
                    </Typography>
                );
        }
    };

    return (
        <Box sx={{ padding: 4, height: '100vh', overflow: 'auto' }}>
            <Grid container spacing={4}>
                <Grid item xs={12} md={3}>
                    <Box display="flex" flexDirection="column" alignItems="flex-start" gap={2}>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => {setCurrentPage('applyLicense');
                                handleOpenDialog('applyLicense');
               }}
                            style={{ width: '200px' }}
                        >
                            Apply License
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => {setCurrentPage('renewLicense');
                                handleOpenDialog('renewLicense');
                            }}
                            style={{ width: '200px' }}
                        >
                            Renew License
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => {setCurrentPage('raiseComplaint');
                                handleOpenDialog('raiseComplaint');
                            }}
                            style={{ width: '200px' }}
                        >
                            Raise Complaint
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => {setCurrentPage('permissionRequest');
                                handleOpenDialog('permissionRequest');
                            }
                                
                            }

                            style={{ width: '200px' }}
                        >
                            Request Permission
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => {setCurrentPage('settings');
                                handleOpenDialog('settings');
                            }

                            }
                            style={{ width: '200px' }}
                        >
                            Settings
                        </Button>
                    </Box>
                </Grid>

                <Grid item xs={12} md={9}>
                    {renderContent()}
                </Grid>
            </Grid>

            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>{
                    dialogType === 'settings' ? 'Update Settings' :
                    dialogType === 'raiseComplaint' ? 'Raise Complaint' :
                    dialogType === 'permissionRequest' ? 'Request Permission' :
                    dialogType === 'renewLicense' ? 'Renew License' : 'Apply License'
                }</DialogTitle>
                <DialogContent>
                    {dialogType === 'settings' ? (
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
                    ) : dialogType === 'raiseComplaint' || dialogType === 'permissionRequest' ? (
                        <>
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
                                margin="dense"
                                label="Description"
                                type="text"
                                fullWidth
                                multiline
                                rows={4}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </>
                    ) : (
                        <>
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
                                label="Renewal Date"
                                type="date"
                                fullWidth
                                value={renewalDate}
                                onChange={(e) => setRenewalDate(e.target.value)}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                required
                            />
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
                            dialogType === 'permissionRequest' ? handleAddRequest :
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


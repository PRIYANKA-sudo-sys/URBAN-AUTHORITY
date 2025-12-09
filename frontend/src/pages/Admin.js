// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, 
//     DialogContentText, DialogTitle, Button, TextField } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const Admin = () => {
//     const [municipalName, setMunicipalName] = useState('');
//     const [policeName, setPoliceName] = useState('');
//     const [policeRank, setPoliceRank] = useState('');
//     const [municipals, setMunicipals] = useState([]);
//     const [police, setPolice] = useState([]);
//     const [settings, setSettings] = useState([]);
//     const [selectedMunicipal, setSelectedMunicipal] = useState(null);
//     const [selectedPolice, setSelectedPolice] = useState(null);
//     const [selectedSetting, setSelectedSetting] = useState(null);
//     const [openMunicipalDialog, setOpenMunicipalDialog] = useState(false);
//     const [openPoliceDialog, setOpenPoliceDialog] = useState(false);
//     const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
//     const [openSettingsDialog, setOpenSettingsDialog] = useState(false);

//     // Columns for the DataGrid
//     const municipalColumns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleMunicipalEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleMunicipalDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     const policeColumns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'rank', headerName: 'Rank', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handlePoliceEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handlePoliceDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     const handleMunicipalEdit = (municipal) => {
//         setMunicipalName(municipal.name);
//         setSelectedMunicipal(municipal);
//         setOpenMunicipalDialog(true);
//     };

//     const handlePoliceEdit = (police) => {
//         setPoliceName(police.name);
//         setPoliceRank(police.rank);
//         setSelectedPolice(police);
//         setOpenPoliceDialog(true);
//     };

//     const handleMunicipalDelete = (municipal) => {
//         setSelectedMunicipal(municipal);
//         setOpenDeleteDialog(true);
//     };

//     const handlePoliceDelete = (police) => {
//         setSelectedPolice(police);
//         setOpenDeleteDialog(true);
//     };

//     const fetchMunicipals = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/municipal');
//             setMunicipals(response.data.municipals);
//         } catch (error) {
//             console.error('Error fetching municipals:', error);
//         }
//     };

//     const fetchPolice = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/police');
//             setPolice(response.data.police);
//         } catch (error) {
//             console.error('Error fetching police:', error);
//         }
//     };

//     const fetchSettings = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/settings');
//             setSettings(response.data.settings);
//         } catch (error) {
//             console.error('Error fetching settings:', error);
//         }
//     };

//     useEffect(() => {
//         fetchMunicipals();
//         fetchPolice();
//         fetchSettings();
//     }, []);

//     const handleMunicipalSubmit = async () => {
//         if (selectedMunicipal) {
//             await handleMunicipalUpdate();
//         } else {
//             await handleMunicipalAdd();
//         }
//         setOpenMunicipalDialog(false);
//         setMunicipalName('');
//         setSelectedMunicipal(null);
//     };

//     const handlePoliceSubmit = async () => {
//         if (selectedPolice) {
//             await handlePoliceUpdate();
//         } else {
//             await handlePoliceAdd();
//         }
//         setOpenPoliceDialog(false);
//         setPoliceName('');
//         setPoliceRank('');
//         setSelectedPolice(null);
//     };

//     const handleMunicipalAdd = async () => {
//         try {
//             await axios.post('http://localhost:3003/municipal/add', { name: municipalName });
//             fetchMunicipals();
//         } catch (error) {
//             console.error('Error adding municipal:', error);
//         }
//     };

//     const handleMunicipalUpdate = async () => {
//         try {
//             await axios.put(`http://localhost:3003/municipal/update/${selectedMunicipal.id}`, { name: municipalName });
//             fetchMunicipals();
//         } catch (error) {
//             console.error('Error updating municipal:', error);
//         }
//     };

//     const handlePoliceAdd = async () => {
//         try {
//             await axios.post('http://localhost:3003/police/add', { name: policeName, rank: policeRank });
//             fetchPolice();
//         } catch (error) {
//             console.error('Error adding police:', error);
//         }
//     };

//     const handlePoliceUpdate = async () => {
//         try {
//             await axios.put(`http://localhost:3003/police/update/${selectedPolice.id}`, { name: policeName, rank: policeRank });
//             fetchPolice();
//         } catch (error) {
//             console.error('Error updating police:', error);
//         }
//     };

//     const handleDelete = async () => {
//         try {
//             if (selectedMunicipal) {
//                 await axios.delete(`http://localhost:3003/municipal/delete/${selectedMunicipal.id}`);
//                 fetchMunicipals();
//             } else if (selectedPolice) {
//                 await axios.delete(`http://localhost:3003/police/delete/${selectedPolice.id}`);
//                 fetchPolice();
//             }
//             setOpenDeleteDialog(false);
//             setSelectedMunicipal(null);
//             setSelectedPolice(null);
//         } catch (error) {
//             console.error('Error deleting:', error);
//         }
//     };

//     return (
//         <div>
//             <Button variant="contained" color="primary" onClick={() => setOpenMunicipalDialog(true)}>
//                 Add Municipal
//             </Button>
//             <Button variant="contained" color="primary" onClick={() => setOpenPoliceDialog(true)}>
//                 Add Police
//             </Button>

//             <div style={{ height: 400, width: '100%' }}>
//                 <h2>Manage Municipal</h2>
//                 <DataGrid rows={municipals} columns={municipalColumns} />

//                 <h2>Manage Police</h2>
//                 <DataGrid rows={police} columns={policeColumns} />
//             </div>

//             {/* Municipal Dialog */}
//             <Dialog open={openMunicipalDialog} onClose={() => setOpenMunicipalDialog(false)}>
//                 <DialogTitle>{selectedMunicipal ? 'Update Municipal' : 'Add Municipal'}</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Name"
//                         type="text"
//                         fullWidth
//                         value={municipalName}
//                         onChange={(e) => setMunicipalName(e.target.value)}
//                         required
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenMunicipalDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={handleMunicipalSubmit} color="primary">
//                         {selectedMunicipal ? 'Update' : 'Add'}
//                     </Button>
//                 </DialogActions>
//             </Dialog>

//             {/* Police Dialog */}
//             <Dialog open={openPoliceDialog} onClose={() => setOpenPoliceDialog(false)}>
//                 <DialogTitle>{selectedPolice ? 'Update Police' : 'Add Police'}</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Name"
//                         type="text"
//                         fullWidth
//                         value={policeName}
//                         onChange={(e) => setPoliceName(e.target.value)}
//                         required
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Rank"
//                         type="text"
//                         fullWidth
//                         value={policeRank}
//                         onChange={(e) => setPoliceRank(e.target.value)}
//                         required
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenPoliceDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={handlePoliceSubmit} color="primary">
//                         {selectedPolice ? 'Update' : 'Add'}
//                     </Button>
//                 </DialogActions>
//             </Dialog>

//             {/* Delete Confirmation Dialog */}
//             <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
//                 <DialogTitle>Confirm Deletion</DialogTitle>
//                 <DialogContent>
//                     <DialogContentText>
//                         Are you sure you want to delete this item?
//                     </DialogContentText>
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenDeleteDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={handleDelete} color="primary">Delete</Button>
//                 </DialogActions>
//             </Dialog>
//         </div>
//     );
// };

// export default Admin;











// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import { IconButton, Dialog, DialogActions, DialogContent, 
//     DialogContentText, DialogTitle, Button, TextField, Box } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const Admin = () => {
//     const [municipalName, setMunicipalName] = useState('');
//     const [policeName, setPoliceName] = useState('');
//     const [policeRank, setPoliceRank] = useState('');
//     const [municipals, setMunicipals] = useState([]);
//     const [police, setPolice] = useState([]);
//     const [settings, setSettings] = useState([]);
//     const [selectedMunicipal, setSelectedMunicipal] = useState(null);
//     const [selectedPolice, setSelectedPolice] = useState(null);
//     const [selectedSetting, setSelectedSetting] = useState(null);
//     const [openMunicipalDialog, setOpenMunicipalDialog] = useState(false);
//     const [openPoliceDialog, setOpenPoliceDialog] = useState(false);
//     const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
//     const [openSettingsDialog, setOpenSettingsDialog] = useState(false);
//     const [selectedPage, setSelectedPage] = useState('municipal'); // to toggle between pages

//     // Columns for the DataGrid
//     const municipalColumns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleMunicipalEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleMunicipalDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     const policeColumns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'rank', headerName: 'Rank', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handlePoliceEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handlePoliceDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     const handleMunicipalEdit = (municipal) => {
//         setMunicipalName(municipal.name);
//         setSelectedMunicipal(municipal);
//         setOpenMunicipalDialog(true);
//     };

//     const handlePoliceEdit = (police) => {
//         setPoliceName(police.name);
//         setPoliceRank(police.rank);
//         setSelectedPolice(police);
//         setOpenPoliceDialog(true);
//     };

//     const handleMunicipalDelete = (municipal) => {
//         setSelectedMunicipal(municipal);
//         setOpenDeleteDialog(true);
//     };

//     const handlePoliceDelete = (police) => {
//         setSelectedPolice(police);
//         setOpenDeleteDialog(true);
//     };

//     const fetchMunicipals = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/municipal');
//             setMunicipals(response.data.municipals);
//         } catch (error) {
//             console.error('Error fetching municipals:', error);
//         }
//     };

//     const fetchPolice = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/police');
//             setPolice(response.data.police);
//         } catch (error) {
//             console.error('Error fetching police:', error);
//         }
//     };

//     const fetchSettings = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/settings');
//             setSettings(response.data.settings);
//         } catch (error) {
//             console.error('Error fetching settings:', error);
//         }
//     };

//     useEffect(() => {
//         fetchMunicipals();
//         fetchPolice();
//         fetchSettings();
//     }, []);

//     const handleMunicipalSubmit = async () => {
//         if (selectedMunicipal) {
//             await handleMunicipalUpdate();
//         } else {
//             await handleMunicipalAdd();
//         }
//         setOpenMunicipalDialog(false);
//         setMunicipalName('');
//         setSelectedMunicipal(null);
//     };

//     const handlePoliceSubmit = async () => {
//         if (selectedPolice) {
//             await handlePoliceUpdate();
//         } else {
//             await handlePoliceAdd();
//         }
//         setOpenPoliceDialog(false);
//         setPoliceName('');
//         setPoliceRank('');
//         setSelectedPolice(null);
//     };

//     const handleMunicipalAdd = async () => {
//         try {
//             await axios.post('http://localhost:3003/municipal/add', { name: municipalName });
//             fetchMunicipals();
//         } catch (error) {
//             console.error('Error adding municipal:', error);
//         }
//     };

//     const handleMunicipalUpdate = async () => {
//         try {
//             await axios.put(`http://localhost:3003/municipal/update/${selectedMunicipal.id}`, { name: municipalName });
//             fetchMunicipals();
//         } catch (error) {
//             console.error('Error updating municipal:', error);
//         }
//     };

//     const handlePoliceAdd = async () => {
//         try {
//             await axios.post('http://localhost:3003/police/add', { name: policeName, rank: policeRank });
//             fetchPolice();
//         } catch (error) {
//             console.error('Error adding police:', error);
//         }
//     };

//     const handlePoliceUpdate = async () => {
//         try {
//             await axios.put(`http://localhost:3003/police/update/${selectedPolice.id}`, { name: policeName, rank: policeRank });
//             fetchPolice();
//         } catch (error) {
//             console.error('Error updating police:', error);
//         }
//     };

//     const handleDelete = async () => {
//         try {
//             if (selectedMunicipal) {
//                 await axios.delete(`http://localhost:3003/municipal/delete/${selectedMunicipal.id}`);
//                 fetchMunicipals();
//             } else if (selectedPolice) {
//                 await axios.delete(`http://localhost:3003/police/delete/${selectedPolice.id}`);
//                 fetchPolice();
//             }
//             setOpenDeleteDialog(false);
//             setSelectedMunicipal(null);
//             setSelectedPolice(null);
//         } catch (error) {
//             console.error('Error deleting:', error);
//         }
//     };

//     return (
//         <Box sx={{ display: 'flex' }}>
//             {/* Left Sidebar for Manage Sections */}
//             <Box sx={{ width: '200px', paddingRight: '20px', display: 'flex', flexDirection: 'column' }}>
//                 <Button variant="contained" color="primary" onClick={() => setSelectedPage('municipal')} sx={{ marginBottom: '50px' ,marginTop:'250px'}}>
//                     Manage Municipal
//                 </Button>
//                 <Button variant="contained" color="primary" onClick={() => setSelectedPage('police')} sx={{ marginBottom: '50px' }}>
//                     Manage Police
//                 </Button>
//                 <Button variant="contained" color="primary" onClick={() => setSelectedPage('settings')} sx={{ marginBottom: '16px' }}>
//                     Settings
//                 </Button>
//             </Box>

//             {/* Right Side for Actions and Data Grid */}
//             <Box sx={{ flex: 1 }}>
//                 {selectedPage === 'municipal' && (
//                     <>
//                         <h2>Manage Municipal</h2>
//                         <Button variant="contained" color="primary" onClick={() => setOpenMunicipalDialog(true)} sx={{ marginBottom: '16px' }}>
//                             Add Municipal
//                         </Button>
//                         <DataGrid rows={municipals} columns={municipalColumns} />
//                     </>
//                 )}

//                 {selectedPage === 'police' && (
//                     <>
//                         <h2>Manage Police</h2>
//                         <Button variant="contained" color="primary" onClick={() => setOpenPoliceDialog(true)} sx={{ marginBottom: '16px' }}>
//                             Add Police
//                         </Button>
//                         <DataGrid rows={police} columns={policeColumns} />
//                     </>
//                 )}

//                 {selectedPage === 'settings' && (
//                     <h2>Settings Page</h2>
//                 )}
//             </Box>

//             {/* Municipal Dialog */}
//             <Dialog open={openMunicipalDialog} onClose={() => setOpenMunicipalDialog(false)}>
//                 <DialogTitle>{selectedMunicipal ? 'Update Municipal' : 'Add Municipal'}</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Name"
//                         type="text"
//                         fullWidth
//                         value={municipalName}
//                         onChange={(e) => setMunicipalName(e.target.value)}
//                         required
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenMunicipalDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={handleMunicipalSubmit} color="primary">
//                         {selectedMunicipal ? 'Update' : 'Add'}
//                     </Button>
//                 </DialogActions>
//             </Dialog>

//             {/* Police Dialog */}
//             <Dialog open={openPoliceDialog} onClose={() => setOpenPoliceDialog(false)}>
//                 <DialogTitle>{selectedPolice ? 'Update Police' : 'Add Police'}</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Name"
//                         type="text"
//                         fullWidth
//                         value={policeName}
//                         onChange={(e) => setPoliceName(e.target.value)}
//                         required
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Rank"
//                         type="text"
//                         fullWidth
//                         value={policeRank}
//                         onChange={(e) => setPoliceRank(e.target.value)}
//                         required
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenPoliceDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={handlePoliceSubmit} color="primary">
//                         {selectedPolice ? 'Update' : 'Add'}
//                     </Button>
//                 </DialogActions>
//             </Dialog>

//             {/* Delete Confirmation Dialog */}
//             <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
//                 <DialogTitle>Confirm Deletion</DialogTitle>
//                 <DialogContent>
//                     <DialogContentText>
//                         Are you sure you want to delete this item?
//                     </DialogContentText>
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenDeleteDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={handleDelete} color="primary">Delete</Button>
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// };

// export default Admin;




// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DataGrid } from '@mui/x-data-grid';
// import {
//     IconButton,
//     Dialog,
//     DialogActions,
//     DialogContent,
//     DialogContentText,
//     DialogTitle,
//     Button,
//     TextField,
//     Box,
//     Avatar,
//     Typography,
// } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';

// const Admin = () => {
//     const [municipalName, setMunicipalName] = useState('');
//     const [policeName, setPoliceName] = useState('');
//     const [policeRank, setPoliceRank] = useState('');
//     const [municipals, setMunicipals] = useState([]);
//     const [police, setPolice] = useState([]);
//     const [settings, setSettings] = useState({ name: '', email: '', phone: '', profilePic: '' });
//     const [selectedMunicipal, setSelectedMunicipal] = useState(null);
//     const [selectedPolice, setSelectedPolice] = useState(null);
//     const [openMunicipalDialog, setOpenMunicipalDialog] = useState(false);
//     const [openPoliceDialog, setOpenPoliceDialog] = useState(false);
//     const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
//     const [openSettingsDialog, setOpenSettingsDialog] = useState(false);
//     const [selectedPage, setSelectedPage] = useState('municipal'); // to toggle between pages

//     // Columns for the DataGrid
//     const municipalColumns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handleMunicipalEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handleMunicipalDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     const policeColumns = [
//         { field: 'id', headerName: 'ID', width: 70 },
//         { field: 'name', headerName: 'Name', width: 130 },
//         { field: 'rank', headerName: 'Rank', width: 130 },
//         {
//             field: 'actions',
//             headerName: 'Actions',
//             width: 150,
//             renderCell: (params) => (
//                 <>
//                     <IconButton onClick={() => handlePoliceEdit(params.row)}>
//                         <EditIcon />
//                     </IconButton>
//                     <IconButton onClick={() => handlePoliceDelete(params.row)}>
//                         <DeleteIcon />
//                     </IconButton>
//                 </>
//             ),
//         },
//     ];

//     const fetchMunicipals = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/municipal');
//             setMunicipals(response.data.municipals);
//         } catch (error) {
//             console.error('Error fetching municipals:', error);
//         }
//     };

//     const fetchPolice = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/police');
//             setPolice(response.data.police);
//         } catch (error) {
//             console.error('Error fetching police:', error);
//         }
//     };

//     const fetchSettings = async () => {
//         try {
//             const response = await axios.get('http://localhost:3003/settings');
//             setSettings(response.data.settings);
//         } catch (error) {
//             console.error('Error fetching settings:', error);
//         }
//     };

//     useEffect(() => {
//         fetchMunicipals();
//         fetchPolice();
//         fetchSettings();
//     }, []);

//     const handleSettingsSubmit = async () => {
//         try {
//             const formData = new FormData();
//             formData.append('name', settings.name);
//             formData.append('email', settings.email);
//             formData.append('phone', settings.phone);
//             if (settings.profilePic instanceof File) {
//                 formData.append('profilePic', settings.profilePic);
//             }

//             await axios.put('http://localhost:3003/settings/update', formData, {
//                 headers: { 'Content-Type': 'multipart/form-data' },
//             });
//             alert('Settings updated successfully!');
//             fetchSettings();
//             setOpenSettingsDialog(false);
//         } catch (error) {
//             console.error('Error updating settings:', error);
//         }
//     };

//     const handleFileChange = (event) => {
//         const file = event.target.files[0];
//         if (file) {
//             setSettings((prev) => ({ ...prev, profilePic: file }));
//         }
//     };
//     const handleMunicipalEdit = (row) => {
//         setSelectedMunicipal(row);
//         setOpenMunicipalDialog(true);
//     };
    
//     const handleMunicipalDelete = async (row) => {
//         if (window.confirm(`Are you sure you want to delete the municipal ${row.name}?`)) {
//             try {
//                 await axios.delete(`http://localhost:3003/municipal/${row.id}`);
//                 alert('Municipal deleted successfully!');
//                 fetchMunicipals(); // Refresh the municipal data
//             } catch (error) {
//                 console.error('Error deleting municipal:', error);
//             }
//         }
//     };
    
//     const handlePoliceEdit = (row) => {
//         setSelectedPolice(row);
//         setOpenPoliceDialog(true);
//     };
    
//     const handlePoliceDelete = async (row) => {
//         if (window.confirm(`Are you sure you want to delete the police officer ${row.name}?`)) {
//             try {
//                 await axios.delete(`http://localhost:3003/police/${row.id}`);
//                 alert('Police officer deleted successfully!');
//                 fetchPolice(); // Refresh the police data
//             } catch (error) {
//                 console.error('Error deleting police officer:', error);
//             }
//         }
//     };
    

//     return (
//         <Box sx={{ display: 'flex' }}>
//             {/* Left Sidebar for Manage Sections */}
//             <Box
//                 sx={{
//                     width: '200px',
//                     paddingRight: '20px',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                 }}
//             >
//                 <Avatar
//                     src={settings.profilePic instanceof File ? URL.createObjectURL(settings.profilePic) : settings.profilePic}
//                     alt="Profile Picture"
//                     sx={{ width: 100, height: 100, marginBottom: 2, marginTop: 5 }}
//                 />
//                 <Typography variant="h6">{settings.name}</Typography>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() => setSelectedPage('municipal')}
//                     sx={{ marginBottom: '16px', marginTop: '50px' }}
//                 >
//                     Manage Municipal
//                 </Button>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() => setSelectedPage('police')}
//                     sx={{  marginBottom: '16px' ,marginTop: '30px' }}
//                 >
//                     Manage Police
//                 </Button>
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() => setOpenSettingsDialog(true)}
//                     sx={{  marginBottom: '16px' ,marginTop: '30px' }}
//                 >
//                     Settings
//                 </Button>
//             </Box>

//             {/* Right Side for Actions and Data Grid */}
//             <Box sx={{ flex: 1, padding: '20px' }}>
//                 {selectedPage === 'municipal' && (
//                     <>
//                         <h2>Manage Municipal</h2>
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={() => setOpenMunicipalDialog(true)}
//                             sx={{ marginBottom: '16px' }}
//                         >
//                             Add Municipal
//                         </Button>
//                         <DataGrid rows={municipals} columns={municipalColumns} />
//                     </>
//                 )}

//                 {selectedPage === 'police' && (
//                     <>
//                         <h2>Manage Police</h2>
//                         <Button
//                             variant="contained"
//                             color="primary"
//                             onClick={() => setOpenPoliceDialog(true)}
//                             sx={{ marginBottom: '16px' }}
//                         >
//                             Add Police
//                         </Button>
//                         <DataGrid rows={police} columns={policeColumns} />
//                     </>
//                 )}
//             </Box>

//             {/* Settings Dialog */}
//             <Dialog open={openSettingsDialog} onClose={() => setOpenSettingsDialog(false)}>
//                 <DialogTitle>Update Settings</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         margin="dense"
//                         label="Name"
//                         type="text"
//                         fullWidth
//                         value={settings.name}
//                         onChange={(e) => setSettings({ ...settings, name: e.target.value })}
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Email"
//                         type="email"
//                         fullWidth
//                         value={settings.email}
//                         onChange={(e) => setSettings({ ...settings, email: e.target.value })}
//                     />
//                     <TextField
//                         margin="dense"
//                         label="Phone"
//                         type="tel"
//                         fullWidth
//                         value={settings.phone}
//                         onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
//                     />
//                     <Button
//                         variant="contained"
//                         component="label"
//                         sx={{ marginTop: 2 }}
//                     >
//                         Upload Profile Picture
//                         <input type="file" hidden onChange={handleFileChange} />
//                     </Button>
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenSettingsDialog(false)} color="secondary">Cancel</Button>
//                     <Button onClick={handleSettingsSubmit} color="primary">Save</Button>
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// };

// export default Admin;





// ----------------------------------------

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DataGrid } from '@mui/x-data-grid';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  IconButton,
  Avatar,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import './Admin.css';

const Admin = () => {
  const [municipals, setMunicipals] = useState([]);
  const [police, setPolice] = useState([]);
  const [settings, setSettings] = useState({ name: '', email: '', phone: '', profilePic: '' });
  const [selectedPage, setSelectedPage] = useState('dashboard');
  const [municipalDialogOpen, setMunicipalDialogOpen] = useState(false);
  const [policeDialogOpen, setPoliceDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);

  const fetchMunicipals = async () => {
    try {
      const response = await axios.get('/municipal');
      setMunicipals(response.data);
    } catch (error) {
      console.error('Error fetching municipals:', error);
    }
  };

  const fetchPolice = async () => {
    try {
      const response = await axios.get('/police');
      setPolice(response.data);
    } catch (error) {
      console.error('Error fetching police:', error);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await axios.get('/settings');
      setSettings(response.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  useEffect(() => {
    fetchMunicipals();
    fetchPolice();
    fetchSettings();
  }, []);

  return (
    <div className="container">
      <div className="navigation">
        <ul>
          <li>
            <a href="#" onClick={() => setSelectedPage('dashboard')}>
              <span className="icon">🏠</span>
              <span className="title">Dashboard</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage('municipal')}>
              <span className="icon">🏢</span>
              <span className="title">Manage Municipal</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage('police')}>
              <span className="icon">👮</span>
              <span className="title">Manage Police</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setSelectedPage('settings')}>
              <span className="icon">⚙</span>
              <span className="title">Settings</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="main">
        {selectedPage === 'dashboard' && (
          <div>
            <h1>Welcome to Admin Dashboard</h1>
            <div className="cardBox">
              <div className="card">
                <div className="numbers">1,504</div>
                <div className="cardName">Daily Views</div>
              </div>
              <div className="card">
                <div className="numbers">80</div>
                <div className="cardName">Sales</div>
              </div>
              <div className="card">
                <div className="numbers">284</div>
                <div className="cardName">Comments</div>
              </div>
              <div className="card">
                <div className="numbers">$7,842</div>
                <div className="cardName">Earnings</div>
              </div>
            </div>
          </div>
        )}

        {selectedPage === 'municipal' && (
          <div>
            <h1>Manage Municipal</h1>
            <Button variant="contained" color="primary" onClick={() => setMunicipalDialogOpen(true)}>
              Add Municipal
            </Button>
            <DataGrid rows={municipals} columns={[{ field: 'name', headerName: 'Municipal Name', width: 200 }]} />
          </div>
        )}

        {selectedPage === 'police' && (
          <div>
            <h1>Manage Police</h1>
            <Button variant="contained" color="primary" onClick={() => setPoliceDialogOpen(true)}>
              Add Police
            </Button>
            <DataGrid rows={police} columns={[{ field: 'name', headerName: 'Police Name', width: 200 }]} />
          </div>
        )}

        {selectedPage === 'settings' && (
          <div>
            <h1>Settings</h1>
            <Typography>Name: {settings.name}</Typography>
            <Typography>Email: {settings.email}</Typography>
          </div>
        )}
      </div>

      {/* Dialogs for adding/updating data */}
      <Dialog open={municipalDialogOpen} onClose={() => setMunicipalDialogOpen(false)}>
        <DialogTitle>Add Municipal</DialogTitle>
        <DialogContent>
          <TextField label="Municipal Name" fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setMunicipalDialogOpen(false)}>Cancel</Button>
          <Button>Add</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={policeDialogOpen} onClose={() => setPoliceDialogOpen(false)}>
        <DialogTitle>Add Police</DialogTitle>
        <DialogContent>
          <TextField label="Police Name" fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPoliceDialogOpen(false)}>Cancel</Button>
          <Button>Add</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Admin;
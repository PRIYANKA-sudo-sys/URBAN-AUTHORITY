//--------------------- WORKING CODE----------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const express = require("express");
const app = express();
const mongoose = require("mongoose");
app.use(express.json());
const cors = require("cors");
app.use(cors());
const bcrypt = require("bcryptjs");
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));



const jwt = require("jsonwebtoken");
var nodemailer = require("nodemailer");

const JWT_SECRET =
  "hvdvay6ert72839289()aiyg8t87qt72393293883uhefiuh78ttq3ifi78272jbkj?[]]pou89ywe";

const mongoUrl = "mongodb://localhost:27017/Urban";


  // const path = require("path");

  // const imagePath = path.join("F:", "UrbanMD", "frontend", "src", "uploads"); // Uses the correct path separator for the platform
  


mongoose
  .connect(mongoUrl, {
    useNewUrlParser: true,
  })
  .then(() => {
    console.log("Connected to database");
  })
  .catch((e) => console.log(e));


require("./license");//LICENSE
//--------------------------------------------------------------------------------------
require("./registration");
const License = require("./license"); // Import License model

//<<<<<<<<<<---------------------------------------------------------LICENSE CODE------------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>
app.post("/applyLicense", async (req, res) => {
  const { Name, LName, licenseNumber, dateOfBirth, nationality, address, duration, email, category } = req.body;

  // Validate all required fields
  if (!Name || !LName || !licenseNumber || !dateOfBirth || !nationality || !address || !duration || !email ||!category) {
      return res.status(400).json({ error: "All fields are required." });
  }

  try {
      // Create and save the license
      const newLicense = new License({
          Name,
          LName,
          licenseNumber,
          dateOfBirth,
          nationality,
          address,
          duration,
          email,
          category,
      });

      const savedLicense = await newLicense.save();
      res.status(200).json({
        message: "License applied successfully.",
        license: {
            // id: savedLicense._id, // Include the ID
            name: savedLicense.Name,
            lname: savedLicense.LName,
            licenseNumber: savedLicense.licenseNumber,
            dateOfBirth: savedLicense.dateOfBirth,
            duration: savedLicense.duration,
            nationality: savedLicense.nationality,
            address: savedLicense.address,
            email: savedLicense.email,
            category: savedLicense.category,
        },
    });
  } catch (error) {
      console.error("Error applying license:", error);

      if (error.code === 11000) {
          // Unique constraint violation for license number
          res.status(400).json({ error: "License number must be unique." });
      } else {
          res.status(500).json({ error: "Internal server error." });
      }
  }
});

//Updating the License
app.put("/updateLicense/:id", async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
      const updatedLicense = await License.findByIdAndUpdate(id, updatedData, { new: true });
      if (!updatedLicense) {
          return res.status(404).json({ error: "License not found" });
      }
      res.status(200).json({ message: "License updated successfully", license: updatedLicense });
  } catch (error) {
      console.error("Error updating license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});



// fetch by category
app.get("/getLicenses", async (req, res) => {
  const { userType } = req.query;
  const filter = {};
  if (userType === "Police") {
    filter.category = "Police";
  } else if (userType === "Municipal") {
    filter.category = "Municipal";
  }
  try {
    const licenses = await License.find(filter);
    res.status(200).json({ licenses });
  } catch (error) {
    console.error("Error fetching licenses:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});


app.get("/getRenewalLicenses", async (req, res) => {
  const { userType } = req.query;
  const filter = { status: "Pending" };
  if (userType === "Police") {
      filter.category = "Police";
  } else if (userType === "Municipal") {
      filter.category = "Municipal";
  }

  try {
      const renewalLicenses = await License.find(filter);
      res.status(200).json({ renewalLicenses });
  } catch (error) {
      console.error("Error fetching renewal licenses:", error);
      res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/renewLicense", async (req, res) => {
  const { licenseNumber, newDuration,newName } = req.body;

  if (!licenseNumber || !newDuration || !newName) {
      return res.status(400).json({ error: "License number and new duration are required." });
  }

  try {
      // Find the license by licenseNumber
      const license = await License.findOne({ licenseNumber });
      if (!license) {
          return res.status(404).json({ error: "License not found." });
      }

      // Update the duration or expiry details
      license.duration = newDuration;
      license.Name = newName;
      license.renewalRequest = true; // Set renewal request flag
      const updatedLicense = await license.save();

      res.status(200).json({
          message: "License renewed successfully",
          license: {
              licenseNumber: updatedLicense.licenseNumber,
              name: updatedLicense.Name,
              duration: updatedLicense.duration,
          },
      });
  } catch (error) {
      console.error("Error renewing license:", error);
      res.status(500).json({ error: "Internal server error" });
  }
});




// Endpoint to fetch user's licenses
app.get("/getLicensesByNameAndEmail", async (req, res) => {
  const { name, email } = req.query; // Use query parameters for both name and email

  if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required." });
  }

  try {
      // Find licenses that match both the name and email
      const licenses = await License.find({
          Name: new RegExp(`^${name}$`, 'i'), // Case-insensitive match for name
          email, // Exact match for email
      });

      if (!licenses.length) {
          return res.status(404).json({ error: "No licenses found for the given name and email." });
      }

      res.status(200).json({ licenses });
  } catch (error) {
      console.error("Error fetching licenses:", error);
      res.status(500).json({ error: "Internal server error" });
  }
});



//STATUS OF LICENSE CODE
app.post("/approveLicense/:id", async (req, res) => {
  const { id } = req.params;

  try {
      const license = await License.findById(id);
      if (!license) {
          return res.status(404).json({ error: "License not found" });
      }

      license.status = "Approved";
      await license.save();

      res.status(200).json({ message: "License approved successfully", license });
  } catch (error) {
      console.error("Error approving license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});


app.post("/denyLicense/:id", async (req, res) => {
  const { id } = req.params;

  try {
      const license = await License.findById(id);
      if (!license) {
          return res.status(404).json({ error: "License not found" });
      }

      license.status = "Denied";
      await license.save();

      res.status(200).json({ message: "License denied successfully", license });
  } catch (error) {
      console.error("Error denying license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/renewLicense/:id", async (req, res) => {
  const { id } = req.params;

  try {
      const license = await License.findById(id);
      if (!license) {
          return res.status(404).json({ error: "License not found" });
      }

      license.status = "Renewed";
      await license.save();

      res.status(200).json({ message: "License renewed successfully", license });
  } catch (error) {
      console.error("Error renewed license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

//<<<<<<<<<<---------------------------------------------------------END LICENSE CODE------------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>



//<<<<<<<<<<---------------------------------------------------------COMPLAINT CODE------------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>
// Import Complaint model
const Complaint = require('./models/complaint');

app.post('/api/complaints', async (req, res) => {
  const { title, description, email } = req.body;

  if (!title || !description || !email) {
    return res.status(400).json({ error: "Title, description, and email are required." });
  }

  try {
    const newComplaint = new Complaint({
      title,
      description,
      email,
      createdAt: new Date(),
      status: 'Pending',
    });

    const savedComplaint = await newComplaint.save();
    res.status(200).json({ status: "ok", data: savedComplaint });
  } catch (error) {
    console.error("Error inserting complaint:", error);
    res.status(500).json({ error: "Failed to insert complaint." });
  }
});

//Fetch complaints in the municipality dashboard
app.get('/api/complaints', async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.status(200).json({ status: 'ok', data: complaints });
  } catch (error) {
    console.error('Error fetching complaints:', error);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
});


app.get('/api/complaint', async (req, res) => {
  const { email } = req.query;

  if (!email) {
      return res.status(400).json({ error: 'Email is required to fetch complaints.' });
  }

  try {
      const complaints = await Complaint.find({ email }).sort({ createdAt: -1 });
      res.status(200).json({ status: 'ok', data: complaints });
  } catch (error) {
      console.error('Error fetching complaints:', error);
      res.status(500).json({ error: 'Failed to fetch complaints' });
  }
});


app.put('/api/complaints/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      id,
      { title, description },
      { new: true, runValidators: true }
    );

    if (!updatedComplaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    res.status(200).json({ message: 'Complaint updated successfully', data: updatedComplaint });
  } catch (error) {
    console.error('Error updating complaint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.delete('/api/complaints/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedComplaint = await Complaint.findByIdAndDelete(id);

    if (!deletedComplaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    res.status(200).json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    console.error('Error deleting complaint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

//<<<<<<<<<<---------------------------------------------------------END COMPLAINT CODE------------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>

//<<<<<<<<<<---------------------------------------------------------PERMISSISONS CODE------------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>
const Permission = require('./models/permission');

// POST /api/permissions - Create a new permission
app.post('/api/permissions', async (req, res) => {
  const { title, description, email } = req.body;

  if (!title || !description || !email) {
    return res.status(400).json({ error: "Title, description, and email are required." });
  }

  try {
    const newPermission = new Permission({
      title,
      description,
      email,
      createdAt: new Date(),
      status: 'Pending',
    });

    const savedPermission = await newPermission.save();
    res.status(200).json({ status: "ok", data: savedPermission });
  } catch (error) {
    console.error("Error inserting permission:", error);
    res.status(500).json({ error: "Failed to insert permission." });
  }
});

//Fetch permissions in the municipality dashboard
app.get('/api/permissions', async (req, res) => {
  try {
    const permissions = await Permission.find().sort({ createdAt: -1 });
    res.status(200).json({ status: 'ok', data: permissions });
  } catch (error) {
    console.error('Error fetching permissions:', error);
    res.status(500).json({ error: 'Failed to fetch permissions' });
  }
});


//Fetch permissions in the User side
app.get('/api/permission', async (req, res) => {
  const { email } = req.query;

  if (!email) {
      return res.status(400).json({ error: 'Email is required to fetch permissions.' });
  }

  try {
      const permissions = await Permission.find({ email }).sort({ createdAt: -1 });
      res.status(200).json({ status: 'ok', data: permissions });
  } catch (error) {
      console.error('Error fetching permissions:', error);
      res.status(500).json({ error: 'Failed to fetch permissions' });
  }
});



app.put('/api/permissions/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const updatedPermission = await Permission.findByIdAndUpdate(
      id,
      { title, description },
      { new: true, runValidators: true }
    );

    if (!updatedPermission) {
      return res.status(404).json({ error: 'Permission not found' });
    }

    res.status(200).json({ message: 'Permission updated successfully', data: updatedPermission });
  } catch (error) {
    console.error('Error updating permission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.delete('/api/permissions/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedPermission = await Permission.findByIdAndDelete(id);

    if (!deletedPermission) {
      return res.status(404).json({ error: 'Permission not found' });
    }

    res.status(200).json({ message: 'Permission deleted successfully' });
  } catch (error) {
    console.error('Error deleting permission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});



//<<<<<<<<<<---------------------------------------------------------END REQUEST CODE------------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>

const User = mongoose.model("registration");

// Register endpoint
app.post("/register", async (req, res) => {
  const { name, mobileno, email, password, cpassword, userType } = req.body;

  if (!name || !mobileno || !email || !password || !cpassword) {
    return res.json({ status: "error", error: "All fields are required" });
  }

  if (password !== cpassword) {
    return res.json({ status: "error", error: "Passwords do not match" });
  }

  try {
    const oldUser = await User.findOne({ email });

    if (oldUser) {
      return res.json({ status: "error", error: "User already exists" });
    }

    await User.create({
      name,
      email,
      mobileno,
      password,
      userType,
    });

    res.send({ status: "ok" });
  } catch (error) {
    console.error(error);
    res.send({ status: "error", error: "Internal Server Error" });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ error: "User Not found" });
  }

  // Direct password comparison without hashing (not recommended for production)
  if (password === user.password) {
    const token = jwt.sign({ email: user.email }, JWT_SECRET, {
      expiresIn: "15m",
    });
    return res.json({
      status: "ok",
      data: token,
      userType: user.userType,  // Include the userType here
    });
  }
  
  res.json({ status: "error", error: "Invalid Password" });
});


//Fetch all users
app.get("/getAllUsers", async (req, res) => {
  try {
    const users = await User.find();
    res.json({ status: "ok", data: users });
  } catch (err) {
    res.json({ status: "error", error: "Failed to fetch users" });
  }
});

app.post("/userData", async (req, res) => {
  const { token } = req.body;
  try {
    const user = jwt.verify(token, JWT_SECRET, (err, res) => {
      if (err) {
        return "token expired";
      }
      return res;
    });
    console.log(user);
    if (user == "token expired") {
      return res.send({ status: "error", data: "token expired" });
    }

    const useremail = user.email;
    User.findOne({ email: useremail })
      .then((data) => {
        res.send({ status: "ok", data: data });
      })
      .catch((error) => {
        res.send({ status: "error", data: error });
      });
  } catch (error) {}
});

app.listen(5000, () => {
  console.log("Server Started");
});


//----------------------------FORGOT PASSWORD----------------------------------------------------------------------------------------
app.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  try {
    const oldUser = await User.findOne({ email });
    if (!oldUser) {
      return res.json({ status: "User Not Exists!!" });
    }

    const secret = JWT_SECRET + oldUser.password;
    const token = jwt.sign({ email: oldUser.email, id: oldUser._id }, secret, { expiresIn: "5m" });
    const link = `http://localhost:3000/reset-password/${oldUser._id}/${token}`; // Update to frontend URL

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "project242002@gmail.com", // Replace with your email
        pass: "kfcpwyncdpjknhnx",       // Use environment variable for production
      },
    });

    const mailOptions = {
      from: "youremail@gmail.com",
      to: email,
      subject: "Password Reset",
      text:` Click the following link to reset your password: ${link}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Email error:", error);
        return res.status(500).json({ status: "error", message: "Failed to send email" });
      } else {
        console.log("Email sent: " + info.response);
        return res.json({ status: "ok", message: "Password reset link sent to email." });
      }
    });
  } catch (error) {
    console.error("Error in /forgot-password:", error);
    res.status(500).json({ status: "error", message: "Internal server error" });
  }
});


app.get("/reset-password/:id/:token", async (req, res) => {
  const { id, token } = req.params;
  const oldUser = await User.findOne({ _id: id });

  if (!oldUser) {
    return res.json({ status: "User Not Exists!!" });
  }

  const secret = JWT_SECRET + oldUser.password;
  try {
    const verify = jwt.verify(token, secret);
    res.render("index", { email: verify.email, status: "Not Verified" });
  } catch (error) {
    console.log("Token verification failed:", error);
    res.send("Invalid or Expired Token");
  }
});

app.post("/reset-password/:id/:token", async (req, res) => {
  const { id, token } = req.params;
  const { password } = req.body;

  const oldUser = await User.findOne({ _id: id });
  if (!oldUser) {
    return res.json({ status: "User Not Exists!!" });
  }
  const secret = JWT_SECRET + oldUser.password;
  try {
    const verify = jwt.verify(token, secret);
    const encryptedPassword = await bcrypt.hash(password, 10);
    await User.updateOne(
      {
        _id: id,
      },
      {
        $set: {
          password: encryptedPassword,
        },
      }
    );
    res.render("index", { email: verify.email, status: "verified" });
  } catch (error) {
    console.log(error);
    res.json({ status: "Something Went Wrong" });
  }
});

app.post("/update-password", async (req, res) => {
  const { email, newPassword, cpassword } = req.body;

  try {
    // Validate request data
    if (!email || !newPassword || !cpassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if new password matches confirm password
    if (newPassword !== cpassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Find the user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update the password
    user.password = newPassword;
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Error updating password:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//----------------------------END FORGOT PASSWORD----------------------------------------------------------------------------------------

// Edit User Route
app.put("/editUser/:id", async (req, res) => {
  const { id } = req.params; // Get user ID from route parameters
  const { name, email, password } = req.body; // Get updated data from request body

  try {
    // Find user by ID and update with the new data
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, password },
      { new: true, runValidators: true } // Options: return updated doc and validate input
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({ message: "User updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.delete("/deleteUser/:id", async (req, res) => {
  const { id } = req.params; // Get the user ID from the route parameter

  try {
    // Delete the user with the provided ID
    const result = await User.deleteOne({ _id: id });

    // Check if a user was deleted
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/paginatedUsers", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // Default to page 1 if not provided
    const limit = parseInt(req.query.limit) || 10; // Default to 10 items per page

    // Calculate start index
    const startIndex = (page - 1) * limit;

    // Get total user count
    const totalUsers = await User.countDocuments();
    

    // Fetch paginated users
    const users = await User.find({})
      .skip(startIndex)
      .limit(limit);

    // Build response
    const results = {
      totalUsers, // Total number of users
      pageCount: Math.ceil(totalUsers / limit), // Total number of pages
      currentPage: page,
      nextPage: page * limit < totalUsers ? page + 1 : null, // Next page, if available
      prevPage: page > 1 ? page - 1 : null, // Previous page, if available
      result: users, // Users for the current page
    };

    res.status(200).json(results);
  } catch (error) {
    console.error("Error fetching paginated users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


app.get('/models/LoginDetail', async (req, res) => {
  try {
    const users = await User.find({}); // Fetch users from MongoDB
    res.json(users);
  } catch (error) {
    res.status(500).send('Error fetching users: ' + error.message);
  }
});

app.post("/getUserDetails", async (req, res) => {
  const { token } = req.body;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return res.status(404).json({ status: "error", message: "User not found" });
    }

    res.json({
      status: "ok",
      data: {
        name: user.name,
        email: user.email,
        mobileno: user.mobileno,
      },
    });
  } catch (error) {
    console.error("Error in /getUserDetails:", error);
    res.status(500).json({ status: "error", message: "Invalid token or internal error" });
  }
});

app.get('/adminDetails', async (req, res) => {
  try {
      const admin = await User.findOne({ userType: 'Admin' }); // Ensure 'Admin' exists in your userType field
      if (admin) {
          res.status(200).json({
              name: admin.name,
              email: admin.email,
              phone: admin.mobileno, // Adjust based on your schema
          });
      } else {
          res.status(404).json({ message: 'Admin not found' });
      }
  } catch (error) {
      console.error('Error fetching admin details:', error);
      res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Fetch police details
app.get("/policeDetails", async (req, res) => {
  try {
    const policeUsers = await User.find({ userType: "Police" }); // Adjust the role field name if different
    if (!policeUsers.length) {
      return res.status(404).json({ message: "No police records found" });
    }
    res.status(200).json({ status: "ok", data: policeUsers });
  } catch (error) {
    console.error("Error fetching police details:", error);
    res.status(500).json({ status: "error", message: "Internal Server Error" });
  }
});


// Fetch municipal details
app.get("/municipalityDetails", async (req, res) => {
  try {
    const municipalityUsers = await User.find({ userType: "Municipal" }); // Adjust userType if necessary
    if (!municipalityUsers.length) {
      return res.status(404).json({ message: "No municipal records found" });
    }
    res.status(200).json({ status: "ok", data: municipalityUsers });
  } catch (error) {
    console.error("Error fetching municipal details:", error);
    res.status(500).json({ status: "error", message: "Internal Server Error" });
  }
});

//---------------------------------------------POLICE CODE-----------------------------------------------------------------------

app.get("/getRenewedLicenses", async (req, res) => {
  const { userType } = req.query;
  const filter = { renewalRequest: true }; // Ensure explicit check for renewalRequest flag

  if (userType === "Police") {
      filter.category = "Police";
  } else if (userType === "Municipal") {
      filter.category = "Municipal";
  }

  try {
      const renewalLicenses = await License.find(filter);
      if (renewalLicenses.length === 0) {
          return res.status(404).json({ message: "No licenses found for renewal." });
      }
      res.status(200).json({ renewalLicenses });
  } catch (error) {
      console.error("Error fetching renewal licenses:", error);
      res.status(500).json({ error: "Internal server error" });
  }
});

app.put("/updateLicense/:id", async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
      const updatedLicense = await License.findByIdAndUpdate(id, updatedData, { new: true });
      if (!updatedLicense) {
          return res.status(404).json({ error: "License not found" });
      }
      res.status(200).json({ message: "License updated successfully", license: updatedLicense });
  } catch (error) {
      console.error("Error updating license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

app.delete("/deleteLicense/:id", async (req, res) => {
  const { id } = req.params;

  try {
      const deletedLicense = await License.findByIdAndDelete(id);
      if (!deletedLicense) {
          return res.status(404).json({ error: "License not found" });
      }
      res.status(200).json({ message: "License deleted successfully" });
  } catch (error) {
      console.error("Error deleting license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/approveLicense/:id", async (req, res) => {
  const { id } = req.params;

  try {
      const license = await License.findById(id);
      if (!license) {
          return res.status(404).json({ error: "License not found" });
      }

      license.status = "Approved";
      await license.save();

      res.status(200).json({ message: "License approved successfully", license });
  } catch (error) {
      console.error("Error approving license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});


app.post("/denyLicense/:id", async (req, res) => {
  const { id } = req.params;

  try {
      const license = await License.findById(id);
      if (!license) {
          return res.status(404).json({ error: "License not found" });
      }

      license.status = "Denied";
      await license.save();

      res.status(200).json({ message: "License denied successfully", license });
  } catch (error) {
      console.error("Error denying license:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/updateLicenseStatus/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // Expecting "Approved" or "Denied"

  try {
      const license = await License.findById(id);
      if (!license) {
          return res.status(404).json({ error: "License not found" });
      }

      license.status = status; // Update status
      await license.save();

      res.status(200).json({ message: `License ${status} successfully`, license });
  } catch (error) {
      console.error("Error updating license status:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/getPoliceDetails", async (req, res) => {
  try {
      const policeDetails = await User.findOne({ userType: "Police" }); // Assuming "userType" defines user roles
      if (!policeDetails) {
          return res.status(404).json({ message: "No police details found" });
      }
      res.status(200).json({
          name: policeDetails.name,
          email: policeDetails.email,
          phone: policeDetails.mobileno, // Assuming mobileno is the field for the phone number
      });
  } catch (error) {
      console.error("Error fetching police details:", error);
      res.status(500).json({ message: "Internal server error" });
  }
});




//----------------------------MUNICIPALITY DASHBOARD CODES----------------------------------------------------------------------------------------

// Fetch municipal details
app.get("/municipalityDetails", async (req, res) => {
  try {
    const municipalityUsers = await User.find({ userType: "Municipal" }); // Adjust userType if necessary
    if (!municipalityUsers.length) {
      return res.status(404).json({ message: "No municipal records found" });
    }
    res.status(200).json({ status: "ok", data: municipalityUsers });
  } catch (error) {
    console.error("Error fetching municipal details:", error);
    res.status(500).json({ status: "error", message: "Internal Server Error" });
  }
});

app.get("/getmunicipalityDetails", async (req, res) => {
  try {
    const municipalityUser = await User.findOne({ userType: "Municipal" });
    if (!municipalityUser) {
      return res.status(404).json({ message: "No municipal records found" });
    }
    res.status(200).json({
      name: municipalityUser.name,
      email: municipalityUser.email,
      phone: municipalityUser.mobileno, // Assuming 'mobileno' matches the schema
    });
  } catch (error) {
    console.error("Error fetching municipal details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});
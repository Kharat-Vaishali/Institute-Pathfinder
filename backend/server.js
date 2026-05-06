const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require('./routes/studentRoutes');
const installmentRoutes = require('./routes/installmentRoutes');
const companyRoutes = require('./routes/companyRoutes');
const applicationRoutes = require('./routes/applicationRoutes')
const inquiryRoutes = require("./routes/inquiryRoutes");
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// DB
connectDB();

// routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/installments",installmentRoutes);
app.use('/api/companies',companyRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/inquiries", inquiryRoutes);
// test route
app.get("/", (req, res) => {
  res.send("API running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
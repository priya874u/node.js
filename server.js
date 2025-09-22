const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");

const app = express();
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/authDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(" DB Error:", err));

// Routes
app.use("/api/auth", authRoutes);

// Start server
app.listen(5000, () => {
  console.log(" Server running on port 5000");
});

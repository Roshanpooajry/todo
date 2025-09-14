const connectDB = require("./config/DBconnection");
const express = require("express");
const todoRoutes = require("./Routes/todoRoutes");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());  

app.use("/api/todos", todoRoutes);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB:", err.message);
  });

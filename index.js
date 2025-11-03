const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();
const { auth } = require("./middlewares/auth-middleware");

dotenv.config();

const connectDB = require("./config/dbConnection");
connectDB();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());
app.use(
  express.urlencoded({
    extended: false,
  })
);
app.use(cookieParser());

const authRoutes = require("./routes/auth-route");
const cvRoutes = require("./routes/cv-routes");
const paymentRoute = require("./routes/payment-route");
app.use("/api/auth", authRoutes);
app.use("/api/cv",auth, cvRoutes);
app.use("/api/payment", auth, paymentRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

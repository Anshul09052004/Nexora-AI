import express from "express";
import dotenv from "dotenv";
import connectDB from "./Config/db.js";
import userRoutes from "./Routes/user.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))

app.use (express.urlencoded({ extended: true }));
app.use("/api/v1/user", userRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

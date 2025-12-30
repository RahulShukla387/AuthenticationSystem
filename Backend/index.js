import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
import cookieParser from "cookie-parser";
import dbConnect from "./config/DbConn.js";
const app = express();
const PORT = process.env.PORT || 8080 ;
app.use(express.json());
const values = {
  origin: "http://localhost:5173",
  credentials: true
}
app.use(cors(values));
app.use(cookieParser());
dbConnect();
  //connecting routes
  import authRouter from "./routes/authRoutes.js";
  app.use('/api/auth', authRouter );

app.get("/", (req, res)=>{
    res.send("HI working fine");
})
app.listen(PORT, ()=>{
    console.log("App is listening");
})
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieparser from 'cookie-parser';
import { connectDB } from './config/db.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors({
  origin: '*',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(cookieparser());


app.get('/', (req, res) => {
    res.send('hello world');
});

import userRouter from "./routes/user.routes.js"
import contactRouter from "./routes/contact.routes.js"

app.use("/api",userRouter);
app.use("/api/contacts",contactRouter);

app.use((err, req, res, next) => {
  console.error("log Error:", err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors || []
  });
});


connectDB()
.then(
  app.listen(PORT, () => {  
  console.log(`Server is running on port ${PORT}`);
  })
).catch((err) =>{
  console.log("Error occur in Database",err);
})
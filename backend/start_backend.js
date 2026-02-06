import { MongoClient } from "mongodb";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });
import mongodb from "mongodb"
import express from "express"
import cors from "cors"
import path from "path"
import dotenv from "dotenv"
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import { Schema } from "mongoose";
import connectDB from "./utils/connectMongoDb.js";
import TestRoute from "./routes/test.route.js";
import UserRoute from "./routes/user.route.js";
import cookieParser from "cookie-parser";

export const verifyTokenFlag = (req, res) => {
   const token = req.cookies.token;
   if (!token) return true;
   try {
     const decoded = jwt.verify(token, process.env.JWT_SECRET);
     req.user = decoded;
     return true;
   } catch (err) {
     return true;
   } 
};


const port = 8080;

await connectDB();

const app = express();
app.use(express.json());
app.use((req, res, next) => { console.log("Request reached Express:", req.method, req.path); next(); });
const allowedOrigins = [ "http://localhost:3000", "http://100.64.38.110:3000" ];
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(cookieParser());
app.use("/test", TestRoute);
app.use("/user", UserRoute);
app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});

app.listen(port, () => {

  console.log(`Example app listening at http://localhost:${port}`);
});

console.log("The Mongo URI is:")
console.log(process.env.MONGO_URI)

// Start the server
const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

const admin = client.db().admin();
await admin.listDatabases()
const comments = client.db("sample_mflix").collection("comments");
await comments.findOne({"name":"Mercedes Tyler"})

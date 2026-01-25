import express from "express";
import cors from "cors";
import authroutes from "./router/authrouter.js";
import tweetroutes from "./router/tweetrouter.js"
import dotenv from "dotenv";


dotenv.config();
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("hi");
});

app.use("/auth", authroutes);
app.use("/tweet",tweetroutes)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

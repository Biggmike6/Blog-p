import express from "express";
import postRoutes from "./post.js"; 
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use("/posts", postRoutes);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({
        message: "Api up and running"
    })
})

app.listen(port, () => {
    console.log(`Backend running on port ${port}`)
})
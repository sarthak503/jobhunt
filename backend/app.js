import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => res.send("Job Hunt Backend Running"));
app.listen(3000, () => console.log("✅ Backend started on port 3000"));

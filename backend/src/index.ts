import path from "node:path";
import express from "express";
import cors from "cors";
import diagnoseRouter from "./routes/diagnoses.ts";
import patientRouter from "./routes/patients.ts";
const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT ?? 3001;
const DIST = path.join(import.meta.dirname, "../../frontend/dist");

app.use(express.static(DIST));

app.get("/api/ping", (_req, res) => {
  console.log("someone pinged here");
  res.send("pong");
});

app.use("/api/diagnoses", diagnoseRouter);
app.use("/api/patients", patientRouter);

app.get("/{*splat}", (_req, res) => {
  res.sendFile(path.join(DIST, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

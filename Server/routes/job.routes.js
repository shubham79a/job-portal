import express from "express";
import { getAllJobs, getJobById, getRecruiterJobs, postJob } from "../controllers/job.controllers.js";
import authUser, { requireRole } from "../middlewares/authUser.js";

const jobRouter = express.Router();

jobRouter.post("/post", authUser, requireRole("recruiter"), postJob);
jobRouter.get("/get", getAllJobs);
jobRouter.get("/get-recruiter-job", authUser, requireRole("recruiter"), getRecruiterJobs);
jobRouter.get("/get/:id", getJobById);

export default jobRouter;

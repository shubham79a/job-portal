import express from "express";
import { applyJob, getApplicants, getAppliedJobs, updateStatus } from "../controllers/application.controllers.js";
import authUser, { requireRole } from "../middlewares/authUser.js";

const applicantionRouter = express.Router();

applicantionRouter.post("/apply/:id", authUser, requireRole("student"), applyJob);
applicantionRouter.get("/get", authUser, requireRole("student"), getAppliedJobs);
applicantionRouter.get("/:id/applicants", authUser, requireRole("recruiter"), getApplicants);
applicantionRouter.post("/status/:id/update", authUser, requireRole("recruiter"), updateStatus);

export default applicantionRouter;

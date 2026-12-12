import express from "express";
import { getCompanyDetailsById, getCompanyDetailsByUser, registerCompany, updateCompany } from "../controllers/company.controllers.js";
import authUser, { requireRole } from "../middlewares/authUser.js";
import { singleUpload } from "../middlewares/multer.js";

const companyRouter = express.Router();

companyRouter.post("/register", authUser, requireRole("recruiter"), registerCompany);
companyRouter.get("/get", authUser, requireRole("recruiter"), getCompanyDetailsByUser);
companyRouter.get("/get/:id", authUser, requireRole("recruiter"), getCompanyDetailsById);
companyRouter.post("/update/:id", authUser, requireRole("recruiter"), singleUpload, updateCompany);

export default companyRouter;

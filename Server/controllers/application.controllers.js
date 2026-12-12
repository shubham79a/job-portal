import { Application } from "../models/application.models.js";
import { Job } from "../models/job.models.js";

// for role === "student"
export const applyJob = async (req, res) => {
    try {
        const userId = req.id;
        const jobId = req.params.id;
        if (!jobId) {
            return res.status(400).json({
                message: "Job id is required",
                success: false,
            });
        }

        // check if user has already applied for the job
        const existingApplication = await Application.findOne({ job: jobId, applicant: userId });
        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job",
                success: false,
            });
        }

        // check if the job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                message: "Job does not exist",
                success: false,
            });
        }

        // create a new application
        const newApplication = await Application.create({
            job: jobId,
            applicant: userId,
        });

        job.applications.push(newApplication._id);
        await job.save();

        return res.status(201).json({
            message: "Application created successfully",
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};

// for role === "student"
export const getAppliedJobs = async (req, res) => {
    try {
        const userId = req.id;

        const application = await Application.find({ applicant: userId })
            .sort({ createdAt: -1 })
            .populate({
                path: "job",
                options: { sort: { createdAt: -1 } },
                populate: {
                    path: "company",
                    options: { sort: { createdAt: -1 } },
                },
            });

        return res.status(200).json({
            application,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};

// role === "recruiter"
export const getApplicants = async (req, res) => {
    try {
        const jobId = req.params.id;

        const job = await Job.findById(jobId).populate({
            path: "applications",
            options: { sort: { createdAt: -1 } },
            populate: {
                path: "applicant",
            },
        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
                success: false,
            });
        }

        if (job.created_by.toString() !== req.id) {
            return res.status(403).json({
                message: "Forbidden: you do not own this job",
                success: false,
            });
        }

        return res.status(200).json({
            job,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};

// role === "recruiter"
export const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const applicationId = req.params.id;
        if (!status) {
            return res.status(400).json({
                message: "Status is required",
                success: false,
            });
        }

        const normalizedStatus = status.toLowerCase();
        if (!["pending", "accepted", "rejected"].includes(normalizedStatus)) {
            return res.status(400).json({
                message: "Invalid status value",
                success: false,
            });
        }

        const application = await Application.findById(applicationId).populate("job");
        if (!application) {
            return res.status(404).json({
                message: "Application not found",
                success: false,
            });
        }

        if (application.job?.created_by?.toString() !== req.id) {
            return res.status(403).json({
                message: "Forbidden: you do not own this job",
                success: false,
            });
        }

        application.status = normalizedStatus;
        await application.save();

        return res.status(200).json({
            message: "Status updated successfully",
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};

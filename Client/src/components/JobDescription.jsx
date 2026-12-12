import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { APPLICANT_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";
import PageContainer from "./shared/PageContainer";
import JobBadges from "./shared/JobBadges";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  Users,
} from "lucide-react";

const JobDescription = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleJob } = useSelector((state) => state.job);
  const { user } = useSelector((state) => state.auth);

  const isInitiallyApplied =
    Boolean(user?._id) &&
    (singleJob?.applications?.some((application) => application.applicant === user._id) || false);

  const [isApplied, setIsApplied] = useState(isInitiallyApplied);

  const params = useParams();
  const jobId = params.id;

  const applyJobHandler = async () => {
    if (!user) {
      toast.error("Please login to apply for this job");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.post(
        `${APPLICANT_API_END_POINT}/apply/${jobId}`,
        {},
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setIsApplied(true);
        const updatedSingleJob = {
          ...singleJob,
          applications: [...(singleJob?.applications || []), { applicant: user?._id }],
        };
        dispatch(setSingleJob(updatedSingleJob));
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Could not submit application");
    }
  };

  useEffect(() => {
    const fetchSingleJobDescription = async () => {
      try {
        const response = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });
        if (response.data.success) {
          dispatch(setSingleJob(response.data.job));
          setIsApplied(
            Boolean(user?._id) &&
              response.data.job.applications.some(
                (application) => application.applicant === user._id
              )
          );
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchSingleJobDescription();
  }, [jobId, dispatch, user?._id]);

  const hasApplied = Boolean(user?._id && isApplied);

  const details = [
    { icon: BriefcaseBusiness, label: "Role", value: singleJob?.title || "—" },
    { icon: MapPin, label: "Location", value: singleJob?.location || "—" },
    {
      icon: Clock,
      label: "Experience",
      value:
        (singleJob?.experienceLevel ?? singleJob?.experience) !== undefined
          ? `${singleJob?.experienceLevel ?? singleJob?.experience} yrs`
          : "—",
    },
    {
      icon: IndianRupee,
      label: "Salary",
      value: singleJob?.salary !== undefined ? `${singleJob.salary} LPA` : "—",
    },
    {
      icon: Users,
      label: "Total Applicants",
      value: singleJob?.applications?.length ?? 0,
    },
    {
      icon: Calendar,
      label: "Posted Date",
      value: singleJob?.createdAt ? singleJob.createdAt.split("T")[0] : "—",
    },
  ];

  return (
    <PageContainer className="py-8 sm:py-10 max-w-4xl">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => navigate(-1)}
        className="mb-5 -ml-2 text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-4 mr-1.5" />
        Back
      </Button>

      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between pb-6 border-b border-border">
          <div>
            {singleJob?.company?.companyName && (
              <p className="text-sm font-medium text-primary mb-1">
                {singleJob.company.companyName}
              </p>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {singleJob?.title || "Job Details"}
            </h1>
            <JobBadges
              position={singleJob?.position}
              jobType={singleJob?.jobType}
              salary={singleJob?.salary}
              className="mt-4"
            />
          </div>

          <Button
            type="button"
            onClick={hasApplied ? undefined : applyJobHandler}
            disabled={hasApplied}
            size="lg"
            className={
              hasApplied
                ? "bg-muted text-muted-foreground cursor-not-allowed shrink-0"
                : "bg-primary hover:bg-[#5b30a6] cursor-pointer shrink-0"
            }
          >
            {hasApplied ? (
              <>
                <CheckCircle2 className="size-4 mr-1.5" />
                Already Applied
              </>
            ) : (
              "Apply Now"
            )}
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {details.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-xl border border-border/70 bg-muted/30 p-3.5"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground truncate">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <h2 className="text-base font-semibold text-foreground pb-2 border-b border-border">
            Job Description
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
            {singleJob?.description || "No description provided."}
          </p>
        </div>
      </div>
    </PageContainer>
  );
};

export default JobDescription;
